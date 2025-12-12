import React from 'react';
import { useParams } from 'react-router-dom';
import { useCompanyBySlug } from '@/hooks/useCompanies';
import { useJobsByCompanySlug } from '@/hooks/useJobs';
import CareersPageContent from '@/components/careers/CareersPageContent';
import { Helmet } from 'react-helmet-async';

const PublicCareers = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: company, isLoading: companyLoading } = useCompanyBySlug(slug);
  const { data: jobs = [], isLoading: jobsLoading } = useJobsByCompanySlug(slug);

  if (companyLoading || jobsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold mb-4 text-foreground">
            Page Not Found
          </h1>
          <p className="text-muted-foreground mb-6">
            The careers page you're looking for doesn't exist.
          </p>
          <a href="/" className="text-primary hover:underline">
            Go to homepage
          </a>
        </div>
      </div>
    );
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": company.name,
    "description": company.description,
    "url": window.location.href,
    "jobPosting": jobs.map(job => ({
      "@type": "JobPosting",
      "title": job.title,
      "description": job.description,
      "datePosted": job.posted_at,
      "employmentType": job.employment_type.toUpperCase().replace('-', '_'),
      "jobLocation": {
        "@type": "Place",
        "address": job.location
      },
      "hiringOrganization": {
        "@type": "Organization",
        "name": company.name
      }
    }))
  };

  return (
    <>
      <Helmet>
        <title>{`Careers at ${company.name} | ${jobs.length} Open Positions`}</title>
        <meta name="description" content={`Join ${company.name}! ${company.tagline || ''} Browse ${jobs.length} open positions.`} />
        <meta property="og:title" content={`Careers at ${company.name}`} />
        <meta property="og:description" content={company.description || `Explore career opportunities at ${company.name}`} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={window.location.href} />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <CareersPageContent company={company} jobs={jobs} />
    </>
  );
};

export default PublicCareers;
