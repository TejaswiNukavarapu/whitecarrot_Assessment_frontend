import React, { createContext, useContext, ReactNode } from 'react';
import { Company, Job } from '@/types/careers';
import { sampleCompanies, sampleJobs } from '@/data/sampleData';

interface CompanyDataContextType {
  getCompanyBySlug: (slug: string) => Company | null;
  getJobsByCompanyId: (companyId: string) => Job[];
  companies: Company[];
  jobs: Job[];
}

const CompanyDataContext = createContext<CompanyDataContextType | undefined>(undefined);

export function CompanyDataProvider({ children }: { children: ReactNode }) {
  const companies = sampleCompanies;
  const jobs = sampleJobs;

  const getCompanyBySlug = (slug: string): Company | null => {
    return companies.find(c => c.slug === slug) || null;
  };

  const getJobsByCompanyId = (companyId: string): Job[] => {
    return jobs.filter(j => j.company_id === companyId && j.is_active);
  };

  return (
    <CompanyDataContext.Provider value={{ 
      getCompanyBySlug, 
      getJobsByCompanyId,
      companies,
      jobs
    }}>
      {children}
    </CompanyDataContext.Provider>
  );
}

export function useCompanyData() {
  const context = useContext(CompanyDataContext);
  if (context === undefined) {
    throw new Error('useCompanyData must be used within a CompanyDataProvider');
  }
  return context;
}
