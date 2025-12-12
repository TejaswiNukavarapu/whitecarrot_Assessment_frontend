import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuthContext } from '@/contexts/AuthContext';
import { useMyCompany } from '@/hooks/useCompanies';
import { Company, ContentSection } from '@/types/careers';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { 
  Eye, 
  Save, 
  Palette, 
  Image, 
  Video, 
  FileText,
  GripVertical,
  Plus,
  Trash2,
  LogOut,
  Building2,
  Link as LinkIcon,
  Briefcase
} from 'lucide-react';
import { useCompanyJobs } from '@/hooks/useJobs';
import { Job } from '@/types/careers';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const CompanyEdit = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { user, signOut, isLoading: authLoading, isRecruiter, isAdmin, company: authCompany } = useAuthContext();
  const { company: dbCompany, updateCompany, isUpdating, isLoading } = useMyCompany();
  
  const [company, setCompany] = useState<Company | null>(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [activeTab, setActiveTab] = useState<'brand' | 'sections' | 'jobs'>('brand');

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
      return;
    }
    
    // Check if user is recruiter/admin
    if (!authLoading && user && !isRecruiter && !isAdmin) {
      toast.error('Access denied. This page is for recruiters and admins only.');
      navigate('/');
      return;
    }
    
    // Check if recruiter has a company
    if (!authLoading && user && (isRecruiter || isAdmin) && !dbCompany && !isLoading) {
      toast.warning('No company associated with your account. Please contact support.');
    }
    
    if (dbCompany) {
      setCompany(dbCompany);
      // Verify slug matches
      if (slug && dbCompany.slug !== slug) {
        navigate(`/${dbCompany.slug}/edit`, { replace: true });
      }
    }
  }, [user, authLoading, dbCompany, navigate, isRecruiter, isAdmin, slug, isLoading]);

  const handleSave = () => {
    if (company) {
      updateCompany(company);
      setHasChanges(false);
    }
  };

  const updateField = <K extends keyof Company>(field: K, value: Company[K]) => {
    if (company) {
      setCompany({ ...company, [field]: value });
      setHasChanges(true);
    }
  };

  const updateSection = (sectionId: string, updates: Partial<ContentSection>) => {
    if (company) {
      const updatedSections = company.content_sections.map(s => 
        s.id === sectionId ? { ...s, ...updates } : s
      );
      setCompany({ ...company, content_sections: updatedSections });
      setHasChanges(true);
    }
  };

  const addSection = () => {
    if (company) {
      const newSection: ContentSection = {
        id: `sec-${Date.now()}`,
        type: 'custom',
        title: 'New Section',
        content: 'Add your content here...',
        order: company.content_sections.length + 1,
        isVisible: true
      };
      setCompany({ ...company, content_sections: [...company.content_sections, newSection] });
      setHasChanges(true);
    }
  };

  const deleteSection = (sectionId: string) => {
    if (company) {
      const updatedSections = company.content_sections.filter(s => s.id !== sectionId);
      setCompany({ ...company, content_sections: updatedSections });
      setHasChanges(true);
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const copyPublicLink = () => {
    const publicUrl = `${window.location.origin}/${company?.slug}/careers`;
    navigator.clipboard.writeText(publicUrl);
    toast.success('Public link copied to clipboard!');
  };

  if (isLoading || authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading company data...</div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect in useEffect
  }

  if (!isRecruiter && !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground mb-4">This page is for recruiters and admins only.</p>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <Building2 className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-2">No Company Found</h1>
          <p className="text-muted-foreground mb-4">
            Your account is not associated with a company. Please contact your administrator to set up your company profile.
          </p>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-gradient-hero flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-display font-bold text-foreground hidden sm:block">CareerHub</span>
              </div>
              <div className="h-6 w-px bg-border hidden sm:block" />
              <div className="flex items-center gap-2">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: company.primary_color }}
                >
                  {company.name.substring(0, 2).toUpperCase()}
                </div>
                <span className="font-medium text-foreground">{company.name}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-3">
              <Button variant="outline" size="sm" onClick={copyPublicLink} className="hidden sm:flex">
                <LinkIcon className="w-4 h-4 mr-2" />
                Copy Link
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate(`/${company.slug}/preview`)}>
                <Eye className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Preview</span>
              </Button>
              <Button size="sm" onClick={handleSave} disabled={!hasChanges || isUpdating} className="bg-gradient-hero hover:opacity-90">
                <Save className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">{isUpdating ? 'Saving...' : 'Save'}</span>
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold mb-2">Company Settings</h1>
          <p className="text-muted-foreground">
            Customize your company's careers page, manage content sections, and post job openings.
          </p>
        </div>

        <div className="flex gap-1 mb-8 bg-muted p-1 rounded-lg w-fit">
          {[
            { id: 'brand', label: 'Brand & Theme', icon: Palette },
            { id: 'sections', label: 'Content Sections', icon: FileText },
            { id: 'jobs', label: 'Jobs', icon: Briefcase },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>

        {activeTab === 'brand' && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-primary" />
                  Brand Colors
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Primary Color</Label>
                    <div className="flex gap-2">
                      <input type="color" value={company.primary_color} onChange={(e) => updateField('primary_color', e.target.value)} className="w-12 h-10 rounded-lg border cursor-pointer" />
                      <Input value={company.primary_color} onChange={(e) => updateField('primary_color', e.target.value)} className="flex-1 font-mono text-sm" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Secondary Color</Label>
                    <div className="flex gap-2">
                      <input type="color" value={company.secondary_color} onChange={(e) => updateField('secondary_color', e.target.value)} className="w-12 h-10 rounded-lg border cursor-pointer" />
                      <Input value={company.secondary_color} onChange={(e) => updateField('secondary_color', e.target.value)} className="flex-1 font-mono text-sm" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Company Info
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Company Name</Label>
                  <Input value={company.name} onChange={(e) => updateField('name', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Tagline</Label>
                  <Input value={company.tagline || ''} onChange={(e) => updateField('tagline', e.target.value)} placeholder="A short, catchy tagline..." />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea value={company.description || ''} onChange={(e) => updateField('description', e.target.value)} rows={4} placeholder="Tell candidates about your company..." />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Image className="w-5 h-5 text-primary" />
                  Logo & Banner
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Logo URL</Label>
                  <Input value={company.logo_url || ''} onChange={(e) => updateField('logo_url', e.target.value)} placeholder="https://example.com/logo.png" />
                </div>
                <div className="space-y-2">
                  <Label>Banner Image URL</Label>
                  <Input value={company.banner_url || ''} onChange={(e) => updateField('banner_url', e.target.value)} placeholder="https://example.com/banner.jpg" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="w-5 h-5 text-primary" />
                  Culture Video
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>YouTube Video URL</Label>
                  <Input 
                    value={company.culture_video_url || ''} 
                    onChange={(e) => updateField('culture_video_url', e.target.value)} 
                    placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..." 
                  />
                  <p className="text-xs text-muted-foreground">
                    You can paste any YouTube URL (watch, youtu.be, or embed). It will be automatically converted.
                  </p>
                </div>
              </CardContent>
            </Card>

          
          </div>
        )}

        {activeTab === 'sections' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground">Toggle visibility • Edit content</p>
              <Button onClick={addSection} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Section
              </Button>
            </div>

            <div className="space-y-4">
              {company.content_sections.sort((a, b) => a.order - b.order).map((section) => (
                <Card key={section.id} className={!section.isVisible ? 'opacity-60' : ''}>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <GripVertical className="w-4 h-4 text-muted-foreground mt-3" />
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-4">
                          <Input value={section.title} onChange={(e) => updateSection(section.id, { title: e.target.value })} className="font-semibold" />
                          <div className="flex items-center gap-2">
                            <Label className="text-sm text-muted-foreground">Visible</Label>
                            <Switch checked={section.isVisible} onCheckedChange={(checked) => updateSection(section.id, { isVisible: checked })} />
                          </div>
                          <Button variant="ghost" size="sm" onClick={() => deleteSection(section.id)} className="text-destructive">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <Textarea value={section.content} onChange={(e) => updateSection(section.id, { content: e.target.value })} rows={4} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'jobs' && <JobsTab company={company} />}
      </main>
    </div>
  );
};

function JobsTab({ company }: { company: Company | null }) {
  const { jobs, isLoading, createJob, updateJob, deleteJob, isCreating, isUpdating, isDeleting } = useCompanyJobs();
  const [showJobDialog, setShowJobDialog] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [jobForm, setJobForm] = useState({
    title: '',
    department: '',
    location: '',
    employment_type: 'full-time' as Job['employment_type'],
    description: '',
    requirements: [''],
    benefits: [''],
    salary_range: '',
    is_active: true,
  });

  const resetForm = () => {
    setJobForm({
      title: '',
      department: '',
      location: '',
      employment_type: 'full-time',
      description: '',
      requirements: [''],
      benefits: [''],
      salary_range: '',
      is_active: true,
    });
    setEditingJob(null);
  };

  const handleOpenDialog = (job?: Job) => {
    if (job) {
      setEditingJob(job);
      setJobForm({
        title: job.title,
        department: job.department || '',
        location: job.location,
        employment_type: job.employment_type,
        description: job.description,
        requirements: job.requirements || [''],
        benefits: job.benefits || [''],
        salary_range: job.salary_range || '',
        is_active: job.is_active,
      });
    } else {
      resetForm();
    }
    setShowJobDialog(true);
  };

  const handleSaveJob = () => {
    if (!company) return;

    const jobData = {
      company_id: company.id,
      ...jobForm,
      requirements: jobForm.requirements.filter(r => r.trim()),
      benefits: jobForm.benefits.filter(b => b.trim()),
    };

    if (editingJob) {
      const jobId = editingJob.id || editingJob._id || (editingJob as any)._id;
      if (!jobId) {
        console.error('Job ID is missing', editingJob);
        return;
      }
      updateJob({ id: jobId, ...jobData });
    } else {
      createJob(jobData as any);
    }
    setShowJobDialog(false);
    resetForm();
  };

  const handleDeleteJob = (id: string) => {
    if (confirm('Are you sure you want to delete this job?')) {
      deleteJob(id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">Manage job postings for your company</p>
        <Button onClick={() => handleOpenDialog()} size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Job
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading jobs...</div>
      ) : jobs.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Briefcase className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">No jobs posted yet</p>
            <Button onClick={() => handleOpenDialog()}>Create Your First Job</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <Card key={job.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{job.title}</h3>
                      <Badge variant={job.is_active ? 'default' : 'secondary'}>
                        {job.is_active ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-2">
                      <span>{job.department}</span>
                      <span>•</span>
                      <span>{job.location}</span>
                      <span>•</span>
                      <span>{job.employment_type}</span>
                      {job.salary_range && (
                        <>
                          <span>•</span>
                          <span>{job.salary_range}</span>
                        </>
                      )}
                    </div>
                    <p className="text-muted-foreground line-clamp-2">{job.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleOpenDialog(job)}>
                      Edit
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDeleteJob(job.id)} disabled={isDeleting}>
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={showJobDialog} onOpenChange={setShowJobDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingJob ? 'Edit Job' : 'Create New Job'}</DialogTitle>
            <p className="text-sm text-muted-foreground">
              {editingJob ? 'Update the job details below' : 'Fill in the job details to create a new posting'}
            </p>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Job Title *</Label>
                <Input
                  value={jobForm.title}
                  onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                  placeholder="Senior Software Engineer"
                />
              </div>
              <div>
                <Label>Department</Label>
                <Input
                  value={jobForm.department}
                  onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })}
                  placeholder="Engineering"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Location *</Label>
                <Input
                  value={jobForm.location}
                  onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                  placeholder="San Francisco, CA"
                />
              </div>
              <div>
                <Label>Employment Type *</Label>
                <Select value={jobForm.employment_type} onValueChange={(v: any) => setJobForm({ ...jobForm, employment_type: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-time">Full-time</SelectItem>
                    <SelectItem value="part-time">Part-time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="internship">Internship</SelectItem>
                    <SelectItem value="remote">Remote</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Description *</Label>
              <Textarea
                value={jobForm.description}
                onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                placeholder="Job description..."
                rows={4}
              />
            </div>
            <div>
              <Label>Requirements (one per line)</Label>
              <div className="space-y-2">
                {jobForm.requirements.map((req, i) => (
                  <Input
                    key={i}
                    value={req}
                    onChange={(e) => {
                      const newReqs = [...jobForm.requirements];
                      newReqs[i] = e.target.value;
                      setJobForm({ ...jobForm, requirements: newReqs });
                    }}
                    placeholder={`Requirement ${i + 1}`}
                  />
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setJobForm({ ...jobForm, requirements: [...jobForm.requirements, ''] })}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Requirement
                </Button>
              </div>
            </div>
            <div>
              <Label>Benefits (one per line)</Label>
              <div className="space-y-2">
                {jobForm.benefits.map((benefit, i) => (
                  <Input
                    key={i}
                    value={benefit}
                    onChange={(e) => {
                      const newBenefits = [...jobForm.benefits];
                      newBenefits[i] = e.target.value;
                      setJobForm({ ...jobForm, benefits: newBenefits });
                    }}
                    placeholder={`Benefit ${i + 1}`}
                  />
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setJobForm({ ...jobForm, benefits: [...jobForm.benefits, ''] })}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Benefit
                </Button>
              </div>
            </div>
            <div>
              <Label>Salary Range</Label>
              <Input
                value={jobForm.salary_range}
                onChange={(e) => setJobForm({ ...jobForm, salary_range: e.target.value })}
                placeholder="$100,000 - $150,000"
              />
            </div>
            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleSaveJob}
                disabled={!jobForm.title || !jobForm.location || !jobForm.description || isCreating || isUpdating}
                className="flex-1"
              >
                {isCreating || isUpdating ? 'Saving...' : editingJob ? 'Update Job' : 'Create Job'}
              </Button>
              <Button variant="outline" onClick={() => { setShowJobDialog(false); resetForm(); }}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default CompanyEdit;
