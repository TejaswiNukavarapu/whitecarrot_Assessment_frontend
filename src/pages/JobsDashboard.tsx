import React, { useState, useMemo } from 'react';
import { useAuthContext } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/integrations/api/client';
import { Job } from '@/types/careers';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useApplyToJob, useMyApplications } from '@/hooks/useApplications';
import { Search, MapPin, Clock, Briefcase, Building2, LogOut, Filter, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const JobsDashboard = () => {
  const { user, signOut, isCandidate } = useAuthContext();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedJob, setSelectedJob] = useState<Job & { companyName?: string; companySlug?: string } | null>(null);
  const [showApplyDialog, setShowApplyDialog] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');
  
  const applyMutation = useApplyToJob();
  const { data: myApplications } = useMyApplications();
  
  const checkIfApplied = (jobId: string) => {
    return myApplications?.some(app => app.job_id === jobId) || false;
  };

  // Fetch all active jobs from all companies
  const { data: allJobs = [], isLoading } = useQuery({
    queryKey: ['all-jobs'],
    queryFn: async () => {
      const { data } = await api.get('/jobs', { params: { active: true } });
      // Fetch company names and slugs for each job
      const jobsWithCompanies = await Promise.all(
        (data || []).map(async (job: Job) => {
          try {
            const { data: company } = await api.get(`/companies/${job.company_id}`);
            return { 
              ...job, 
              companyName: company?.name || 'Unknown Company',
              companySlug: company?.slug || null
            };
          } catch {
            return { 
              ...job, 
              companyName: 'Unknown Company',
              companySlug: null
            };
          }
        })
      );
      return jobsWithCompanies;
    },
  });

  // Extract unique locations and types
  const locations = useMemo(() => {
    const locs = [...new Set(allJobs.map((j: Job) => j.location))];
    return locs.sort();
  }, [allJobs]);

  const employmentTypes = useMemo(() => {
    const types = [...new Set(allJobs.map((j: Job) => j.employment_type))];
    return types;
  }, [allJobs]);

  // Filter jobs
  const filteredJobs = useMemo(() => {
    return allJobs.filter((job: Job & { companyName?: string; companySlug?: string }) => {
      const matchesSearch = 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.department?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.companyName?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesLocation = 
        locationFilter === 'all' || job.location === locationFilter;
      
      const matchesType = 
        typeFilter === 'all' || job.employment_type === typeFilter;

      return matchesSearch && matchesLocation && matchesType;
    });
  }, [allJobs, searchQuery, locationFilter, typeFilter]);

  const handleViewDetails = (job: Job & { companyName?: string; companySlug?: string }) => {
    if (job.companySlug) {
      navigate(`/${job.companySlug}/careers`);
    } else {
      // Fallback to dialog if no slug available
      setSelectedJob(job);
    }
  };

  const handleApply = (job: Job & { companyName?: string; companySlug?: string }) => {
    if (!isCandidate) {
      toast.error('Please login as a candidate to apply');
      return;
    }
    setSelectedJob(job);
    setShowApplyDialog(true);
  };

  const handleSubmitApplication = () => {
    if (!selectedJob) return;
    
    applyMutation.mutate(
      {
        jobId: selectedJob.id,
        coverLetter: coverLetter || undefined,
        resumeUrl: resumeUrl || undefined,
      },
      {
        onSuccess: () => {
          setShowApplyDialog(false);
          setCoverLetter('');
          setResumeUrl('');
          setSelectedJob(null);
        },
      }
    );
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const clearFilters = () => {
    setSearchQuery('');
    setLocationFilter('all');
    setTypeFilter('all');
  };

  const hasActiveFilters = searchQuery || locationFilter !== 'all' || typeFilter !== 'all';

  const formatEmploymentType = (type: string) => {
    return type.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  if (!isCandidate) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground mb-4">This page is for candidates only.</p>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Building2 className="w-6 h-6 text-primary" />
              <span className="font-display font-bold text-xl">CareerHub</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                {user?.full_name || user?.email}
              </span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold mb-2">Browse All Jobs</h1>
          <p className="text-muted-foreground">Find your next opportunity across all companies</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-card rounded-xl p-4 sm:p-6 shadow-sm border border-border mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by job title, department, or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11"
              />
            </div>
            
            <div className="flex gap-3">
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-[180px] h-11">
                  <MapPin className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  {locations.map(loc => (
                    <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[180px] h-11">
                  <Clock className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {employmentTypes.map(type => (
                    <SelectItem key={type} value={type}>
                      {formatEmploymentType(type)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {hasActiveFilters && (
                <Button variant="outline" onClick={clearFilters}>
                  <X className="w-4 h-4 mr-2" />
                  Clear
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Jobs List */}
        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">Loading jobs...</div>
        ) : filteredJobs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No jobs found matching your criteria.</p>
            {hasActiveFilters && (
              <Button variant="outline" onClick={clearFilters}>
                Clear Filters
              </Button>
            )}
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredJobs.map((job: Job & { companyName?: string }) => (
              <Card key={job.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Briefcase className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-1">{job.title}</h3>
                          <p className="text-muted-foreground mb-2">{job.companyName || 'Unknown Company'}</p>
                          <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {job.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {formatEmploymentType(job.employment_type)}
                            </span>
                            {job.department && (
                              <Badge variant="secondary">{job.department}</Badge>
                            )}
                            {job.salary_range && (
                              <Badge variant="outline">{job.salary_range}</Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <p className="text-muted-foreground line-clamp-2 mt-2">
                        {job.description}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2 sm:w-auto w-full">
                      <Button
                        onClick={() => handleApply(job)}
                        disabled={checkIfApplied(job.id)}
                        className="w-full sm:w-auto"
                      >
                        {checkIfApplied(job.id) ? 'Already Applied' : 'Apply Now'}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => handleViewDetails(job)}
                        className="w-full sm:w-auto"
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Job Details Dialog */}
      <Dialog open={!!selectedJob && !showApplyDialog} onOpenChange={() => setSelectedJob(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedJob && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedJob.title}</DialogTitle>
                <p className="text-muted-foreground">{selectedJob.companyName}</p>
              </DialogHeader>
              <div className="space-y-6 mt-4">
                <div className="flex flex-wrap gap-2">
                  <Badge>{selectedJob.location}</Badge>
                  <Badge>{formatEmploymentType(selectedJob.employment_type)}</Badge>
                  {selectedJob.department && <Badge variant="secondary">{selectedJob.department}</Badge>}
                  {selectedJob.salary_range && <Badge variant="outline">{selectedJob.salary_range}</Badge>}
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Description</h4>
                  <p className="text-muted-foreground whitespace-pre-line">{selectedJob.description}</p>
                </div>
                {selectedJob.requirements?.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-2">Requirements</h4>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      {selectedJob.requirements.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedJob.benefits?.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-2">Benefits</h4>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      {selectedJob.benefits.map((benefit, i) => (
                        <li key={i}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="flex gap-3 pt-4 border-t">
                  <Button
                    onClick={() => {
                      setSelectedJob(null);
                      handleApply(selectedJob);
                    }}
                    disabled={selectedJob ? checkIfApplied(selectedJob.id) : false}
                    className="flex-1"
                  >
                    {selectedJob && checkIfApplied(selectedJob.id) ? 'Already Applied' : 'Apply Now'}
                  </Button>
                  {selectedJob?.companySlug && (
                    <Button
                      variant="default"
                      onClick={() => {
                        setSelectedJob(null);
                        navigate(`/${selectedJob.companySlug}/careers`);
                      }}
                    >
                      View Company Page
                    </Button>
                  )}
                  <Button variant="outline" onClick={() => setSelectedJob(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Apply Dialog */}
      <Dialog open={showApplyDialog} onOpenChange={setShowApplyDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Apply for {selectedJob?.title}</DialogTitle>
            <p className="text-sm text-muted-foreground">{selectedJob?.companyName}</p>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label htmlFor="coverLetter">Cover Letter (Optional)</Label>
              <Textarea
                id="coverLetter"
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Tell us why you're interested in this position..."
                rows={4}
              />
            </div>
            <div>
              <Label htmlFor="resumeUrl">Resume URL (Optional)</Label>
              <Input
                id="resumeUrl"
                type="url"
                value={resumeUrl}
                onChange={(e) => setResumeUrl(e.target.value)}
                placeholder="https://example.com/resume.pdf"
              />
            </div>
            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleSubmitApplication}
                disabled={applyMutation.isPending}
                className="flex-1"
              >
                {applyMutation.isPending ? 'Submitting...' : 'Submit Application'}
              </Button>
              <Button variant="outline" onClick={() => setShowApplyDialog(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default JobsDashboard;

