import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import CareersPageContent from '@/components/careers/CareersPageContent';
import { useCompanyBySlug } from '@/hooks/useCompanies';
import { useJobsByCompanySlug } from '@/hooks/useJobs';

const CompanyPreview = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { data: company, isLoading: companyLoading } = useCompanyBySlug(slug);
  const { data: jobs = [], isLoading: jobsLoading } = useJobsByCompanySlug(slug);

  if (companyLoading || jobsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Loading preview...</div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Company not found</h1>
          <Button onClick={() => navigate('/login')}>Back to Login</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">

      <div className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(`/${slug}/edit`)}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Editor
              </Button>
              <span className="text-sm text-muted-foreground">
                Preview Mode
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(`/${slug}/careers`, '_blank')}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Open Public Page
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="border-4 border-dashed border-border m-4 rounded-xl overflow-hidden">
        <CareersPageContent company={company} jobs={jobs} isPreview />
      </div>
    </div>
  );
};

export default CompanyPreview;
