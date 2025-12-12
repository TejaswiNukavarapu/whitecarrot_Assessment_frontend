import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Company, Job } from '@/types/careers';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  Clock, 
  ExternalLink,
  Building2,
  Users,
  Heart,
  Star,
  ChevronRight,
  Filter,
  X,
  Globe,
  Linkedin,
  Twitter,
  DollarSign
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface CareersPageContentProps {
  company: Company;
  jobs: Job[];
  isPreview?: boolean;
}

const CareersPageContent: React.FC<CareersPageContentProps> = ({ 
  company, 
  jobs,
  isPreview = false 
}) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const locations = useMemo(() => {
    const locs = [...new Set(jobs.map(j => j.location))];
    return locs.sort();
  }, [jobs]);

  const employmentTypes = useMemo(() => {
    const types = [...new Set(jobs.map(j => j.employment_type))];
    return types;
  }, [jobs]);
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch = 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (job.department?.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesLocation = 
        locationFilter === 'all' || job.location === locationFilter;
      
      const matchesType = 
        typeFilter === 'all' || job.employment_type === typeFilter;

      return matchesSearch && matchesLocation && matchesType;
    });
  }, [jobs, searchQuery, locationFilter, typeFilter]);

  const groupedJobs = useMemo(() => {
    const groups: { [key: string]: Job[] } = {};
    filteredJobs.forEach(job => {
      const dept = job.department || 'Other';
      if (!groups[dept]) {
        groups[dept] = [];
      }
      groups[dept].push(job);
    });
    return groups;
  }, [filteredJobs]);

  const clearFilters = () => {
    setSearchQuery('');
    setLocationFilter('all');
    setTypeFilter('all');
  };

  const hasActiveFilters = searchQuery || locationFilter !== 'all' || typeFilter !== 'all';

  const formatEmploymentType = (type: string) => {
    return type.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const handleApply = (job: Job) => {
    if (isPreview) return;
    navigate(`/jobs/${job.id}/apply`);
  };

  return (
    <div 
      className="min-h-screen bg-background"
      style={{ '--brand-primary': company.primary_color, '--brand-secondary': company.secondary_color } as React.CSSProperties}
    >
      <header 
        className="relative overflow-hidden"
        style={{ 
          background: company.banner_url 
            ? `linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url(${company.banner_url}) center/cover`
            : `linear-gradient(135deg, ${company.primary_color} 0%, ${company.secondary_color} 100%)`
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center animate-fade-in-up">
            {company.logo_url ? (
              <img 
                src={company.logo_url} 
                alt={`${company.name} logo`}
                className="h-16 sm:h-20 mx-auto mb-6 object-contain"
              />
            ) : (
              <div 
                className="w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center text-2xl font-bold bg-white/20 backdrop-blur-sm"
                style={{ color: 'white' }}
              >
                {company.name.substring(0, 2).toUpperCase()}
              </div>
            )}
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
              Join {company.name}
            </h1>
            
            {company.tagline && (
              <p className="text-lg sm:text-xl text-white/90 mb-6 max-w-2xl mx-auto">
                {company.tagline}
              </p>
            )}
            
            <div className="flex items-center justify-center gap-4 text-white/80">
              <span className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                {jobs.length} Open Positions
              </span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full h-auto">
            <path 
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" 
              fill="hsl(var(--background))"
            />
          </svg>
        </div>
      </header>
      {company.description && (
        <section className="py-12 sm:py-16 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed text-center">
              {company.description}
            </p>
          </div>
        </section>
      )}
      {company.content_sections?.filter(s => s.isVisible).sort((a, b) => a.order - b.order).length > 0 && (
        <section className="py-12 sm:py-16 bg-muted/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2">
              {company.content_sections
                ?.filter(s => s.isVisible)
                .sort((a, b) => a.order - b.order)
                .map((section, index) => (
                  <div 
                    key={section.id} 
                    className="bg-card rounded-xl p-6 sm:p-8 shadow-sm border border-border animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      {section.type === 'about' && <Building2 className="w-5 h-5" style={{ color: company.primary_color }} />}
                      {section.type === 'culture' && <Users className="w-5 h-5" style={{ color: company.primary_color }} />}
                      {section.type === 'benefits' && <Heart className="w-5 h-5" style={{ color: company.primary_color }} />}
                      {section.type === 'values' && <Star className="w-5 h-5" style={{ color: company.primary_color }} />}
                      {section.type === 'team' && <Users className="w-5 h-5" style={{ color: company.primary_color }} />}
                      {section.type === 'custom' && <Briefcase className="w-5 h-5" style={{ color: company.primary_color }} />}
                      <h2 className="text-xl font-display font-bold text-foreground">
                        {section.title}
                      </h2>
                    </div>
                    <div className="text-muted-foreground whitespace-pre-line leading-relaxed">
                      {section.content}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>
      )}
      {company.culture_video_url && (() => {
        // Convert YouTube URL to embed format if needed
        const getEmbedUrl = (url: string): string => {
          if (!url) return '';
          
          // Already in embed format
          if (url.includes('youtube.com/embed/')) {
            return url;
          }
          
          // Regular YouTube URL - extract video ID
          const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
          const match = url.match(regExp);
          const videoId = match && match[2].length === 11 ? match[2] : null;
          
          if (videoId) {
            return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
          }
          
          // Return as-is if can't parse
          return url;
        };

        const embedUrl = getEmbedUrl(company.culture_video_url);

        return (
          <section className="py-12 sm:py-16 bg-background">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-2">
                  Life at {company.name}
                </h2>
                <p className="text-muted-foreground">
                  Get a glimpse of our culture and team
                </p>
              </div>
              <div className="aspect-video rounded-xl overflow-hidden shadow-lg bg-muted">
                {embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title={`Life at ${company.name}`}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <p>Invalid video URL</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })()}
      <section id="jobs" className="py-12 sm:py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-2">
              Open Positions
            </h2>
            <p className="text-muted-foreground">
              Find your next opportunity at {company.name}
            </p>
          </div>
          <div className="bg-card rounded-xl p-4 sm:p-6 shadow-sm border border-border mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search by job title or department..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-11"
                  aria-label="Search jobs"
                />
              </div>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="sm:hidden"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
                {hasActiveFilters && (
                  <Badge variant="secondary" className="ml-2">
                    Active
                  </Badge>
                )}
              </Button>
              <div className="hidden sm:flex gap-3">
                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger className="w-[180px] h-11" aria-label="Filter by location">
                    <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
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
                  <SelectTrigger className="w-[180px] h-11" aria-label="Filter by job type">
                    <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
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
              </div>
            </div>
            {showFilters && (
              <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-border sm:hidden">
                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger className="h-11" aria-label="Filter by location">
                    <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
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
                  <SelectTrigger className="h-11" aria-label="Filter by job type">
                    <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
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
              </div>
            )}
            {hasActiveFilters && (
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                <span className="text-sm text-muted-foreground">Active filters:</span>
                <div className="flex flex-wrap gap-2">
                  {searchQuery && (
                    <Badge variant="secondary" className="gap-1">
                      "{searchQuery}"
                      <button onClick={() => setSearchQuery('')} aria-label="Clear search">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  )}
                  {locationFilter !== 'all' && (
                    <Badge variant="secondary" className="gap-1">
                      {locationFilter}
                      <button onClick={() => setLocationFilter('all')} aria-label="Clear location filter">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  )}
                  {typeFilter !== 'all' && (
                    <Badge variant="secondary" className="gap-1">
                      {formatEmploymentType(typeFilter)}
                      <button onClick={() => setTypeFilter('all')} aria-label="Clear type filter">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="ml-auto text-muted-foreground"
                >
                  Clear all
                </Button>
              </div>
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            Showing {filteredJobs.length} of {jobs.length} positions
          </p>
          {filteredJobs.length === 0 ? (
            <div className="text-center py-12 bg-card rounded-xl border border-border">
              <Briefcase className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No positions found
              </h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search or filters
              </p>
              {hasActiveFilters && (
                <Button variant="outline" onClick={clearFilters}>
                  Clear all filters
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-8">
              {Object.entries(groupedJobs).map(([department, deptJobs]) => (
                <div key={department}>
                  <h3 className="text-lg font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                    {department}
                    <Badge variant="secondary">{deptJobs.length}</Badge>
                  </h3>
                  <div className="space-y-3">
                    {deptJobs.map((job, index) => (
                      <article
                        key={job.id || `job-${index}`}
                        className="group bg-card rounded-xl p-4 sm:p-6 border border-border hover:border-primary/30 hover:shadow-md transition-all duration-200 cursor-pointer"
                        tabIndex={0}
                        role="button"
                        aria-label={`View ${job.title} position`}
                        onClick={() => setSelectedJob(job)}
                        onKeyDown={(e) => e.key === 'Enter' && setSelectedJob(job)}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex-1">
                            <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                              {job.title}
                            </h4>
                            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {job.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {formatEmploymentType(job.employment_type)}
                              </span>
                              {job.salary_range && (
                                <span className="flex items-center gap-1">
                                  <DollarSign className="w-4 h-4" />
                                  {job.salary_range}
                                </span>
                              )}
                            </div>
                          </div>
                          <ChevronRight 
                            className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all hidden sm:block" 
                          />
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <Dialog open={!!selectedJob} onOpenChange={() => setSelectedJob(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedJob && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedJob.title}</DialogTitle>
                <DialogDescription>
                  View full job details and apply for this position
                </DialogDescription>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {selectedJob.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {formatEmploymentType(selectedJob.employment_type)}
                  </span>
                  {selectedJob.salary_range && (
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      {selectedJob.salary_range}
                    </span>
                  )}
                </div>
              </DialogHeader>
              
              <div className="space-y-6 mt-4">
                <div>
                  <h4 className="font-semibold mb-2">About the Role</h4>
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
                    className="flex-1" 
                    style={{ backgroundColor: company.primary_color }}
                    onClick={() => handleApply(selectedJob)}
                    disabled={isPreview}
                  >
                    {isPreview ? 'Preview Mode' : 'Apply Now'}
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedJob(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
      <footer className="py-8 bg-card border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {company.logo_url ? (
                <img 
                  src={company.logo_url} 
                  alt={company.name}
                  className="h-8 object-contain"
                />
              ) : (
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-white"
                  style={{ backgroundColor: company.primary_color }}
                >
                  {company.name.substring(0, 2).toUpperCase()}
                </div>
              )}
              <span className="font-medium text-foreground">{company.name}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} {company.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CareersPageContent;
