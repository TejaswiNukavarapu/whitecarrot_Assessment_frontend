import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/integrations/api/client';
import { Company, ContentSection } from '@/types/careers';
import { toast } from 'sonner';

function normalizeCompany(data: any): Company {
  // Handle old format fields
  const primaryColor = data.primary_color || data.brand?.primaryColor || '#3b82f6';
  const secondaryColor = data.secondary_color || data.brand?.accentColor || '#1e40af';
  const logoUrl = data.logo_url || data.logoUrl;
  const bannerUrl = data.banner_url || data.bannerUrl;
  const description = data.description || data.aboutHtml || '';
  
  // Handle content sections - convert old 'sections' to new 'content_sections' format
  let contentSections: ContentSection[] = [];
  
  if (data.content_sections && Array.isArray(data.content_sections) && data.content_sections.length > 0) {
    // New format
    contentSections = data.content_sections.map((section: any) => ({
      id: section.id || `sec-${Date.now()}-${Math.random()}`,
      type: section.type || 'custom',
      title: section.title || 'Untitled',
      content: section.content || '',
      order: section.order || 0,
      isVisible: section.isVisible !== undefined ? section.isVisible : true,
    }));
  } else if (data.sections && Array.isArray(data.sections) && data.sections.length > 0) {
    // Old format - convert sections to content_sections
    contentSections = data.sections.map((section: any, index: number) => ({
      id: section.id || `sec-${Date.now()}-${index}`,
      type: section.type || 'custom',
      title: section.title || 'Untitled',
      content: section.content || '',
      order: section.order || index + 1,
      isVisible: true,
    }));
  }

  return {
    id: data.id || data._id,
    slug: data.slug || '',
    name: data.name || '',
    logo_url: logoUrl,
    banner_url: bannerUrl,
    culture_video_url: data.culture_video_url || data.cultureVideoUrl,
    primary_color: primaryColor,
    secondary_color: secondaryColor,
    tagline: data.tagline || '',
    description: description,
    content_sections: contentSections,
    is_published: data.is_published !== undefined ? data.is_published : false,
    created_at: data.created_at || data.createdAt || new Date().toISOString(),
    updated_at: data.updated_at || data.updatedAt || new Date().toISOString(),
  };
}

export function useCompanies() {
  const queryClient = useQueryClient();

  const { data: companies = [], isLoading } = useQuery({
    queryKey: ['companies'],
    queryFn: async () => {
      const { data } = await api.get('/companies', { params: { published: true } });
      return (data || []).map(normalizeCompany);
    },
  });

  const getCompanyBySlug = async (slug: string): Promise<Company | null> => {
    const { data } = await api.get(`/companies/slug/${slug}`);
    return data ? normalizeCompany(data) : null;
  };

  const updateCompanyMutation = useMutation({
    mutationFn: async (company: Partial<Company> & { id: string }) => {
      const { id, ...updates } = company;
      const { data } = await api.patch(`/companies/${id}`, {
        ...updates,
        content_sections: updates.content_sections as any,
      });
      return normalizeCompany(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['companies'] });
      queryClient.invalidateQueries({ queryKey: ['my-company'] });
      toast.success('Company updated successfully');
    },
    onError: (error) => {
      console.error('Error updating company:', error);
      toast.error('Failed to update company');
    },
  });

  return {
    companies,
    isLoading,
    getCompanyBySlug,
    updateCompany: updateCompanyMutation.mutate,
    isUpdating: updateCompanyMutation.isPending,
  };
}

export function useCompanyBySlug(slug: string | undefined) {
  return useQuery({
    queryKey: ['company', slug],
    queryFn: async () => {
      if (!slug) return null;
      const { data } = await api.get(`/companies/slug/${slug}`);
      return data ? normalizeCompany(data) : null;
    },
    enabled: !!slug,
  });
}

export function useMyCompany() {
  const queryClient = useQueryClient();

  const { data: company, isLoading, refetch } = useQuery({
    queryKey: ['my-company'],
    queryFn: async () => {
      const { data } = await api.get('/auth/me');
      if (!data.company) return null;
      return normalizeCompany(data.company);
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (updates: Partial<Company>) => {
      if (!company) throw new Error('No company found');
      const { data } = await api.patch(`/companies/${company.id}`, {
        ...updates,
        content_sections: updates.content_sections as any,
      });
      return normalizeCompany(data);
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['my-company'], data);
      queryClient.invalidateQueries({ queryKey: ['companies'] });
      toast.success('Changes saved successfully!');
    },
    onError: (error) => {
      console.error('Error updating company:', error);
      toast.error('Failed to save changes');
    },
  });

  return {
    company,
    isLoading,
    refetch,
    updateCompany: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
  };
}
