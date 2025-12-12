import { useState, useEffect, useCallback } from 'react';
import { api } from '@/integrations/api/client';
import { Profile, UserRole, Company } from '@/types/careers';

export function useAuth() {
  const [user, setUser] = useState<Profile | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [company, setCompany] = useState<Company | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUserData = useCallback(async () => {
    try {
      const { data } = await api.get('/auth/me');
      setUser(data.user);
      setProfile(data.user);
      setRoles(data.roles || []);
      setCompany(data.company ? normalizeCompany(data.company) : null);
    } catch (error) {
      setUser(null);
      setProfile(null);
      setRoles([]);
      setCompany(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      fetchUserData();
    } else {
      setIsLoading(false);
    }
  }, [fetchUserData]);

  const signUp = async (email: string, password: string, fullName?: string) => {
    const { data } = await api.post('/auth/signup', { email, password, fullName });
    localStorage.setItem('auth_token', data.token);
    await fetchUserData();
    return { data, error: null };
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('auth_token', data.token);
      await fetchUserData();
      return { data, error: null };
    } catch (error: any) {
      return { 
        data: null, 
        error: { message: error.response?.data?.message || 'Login failed' } 
      };
    }
  };

  const signOut = async () => {
    localStorage.removeItem('auth_token');
    setUser(null);
    setProfile(null);
    setRoles([]);
    setCompany(null);
    return { error: null };
  };

  const hasRole = (role: 'admin' | 'recruiter' | 'candidate') => {
    return roles.some((r) => r.role === role);
  };

  const isRecruiter = hasRole('recruiter');
  const isCandidate = hasRole('candidate');
  const isAdmin = hasRole('admin');

  return {
    user,
    session: null,
    profile,
    roles,
    company,
    isLoading,
    isRecruiter,
    isCandidate,
    isAdmin,
    hasRole,
    signUp,
    signIn,
    signOut,
    refetchUserData: fetchUserData,
  };
}

function normalizeCompany(company: any): Company {
  // Handle old format fields
  const primaryColor = company.primary_color || company.brand?.primaryColor || '#3b82f6';
  const secondaryColor = company.secondary_color || company.brand?.accentColor || '#1e40af';
  const logoUrl = company.logo_url || company.logoUrl;
  const bannerUrl = company.banner_url || company.bannerUrl;
  const description = company.description || company.aboutHtml || '';
  
  // Handle content sections - convert old 'sections' to new 'content_sections' format
  let contentSections: any[] = [];
  
  if (company.content_sections && Array.isArray(company.content_sections) && company.content_sections.length > 0) {
    // New format
    contentSections = company.content_sections.map((section: any) => ({
      id: section.id || `sec-${Date.now()}-${Math.random()}`,
      type: section.type || 'custom',
      title: section.title || 'Untitled',
      content: section.content || '',
      order: section.order || 0,
      isVisible: section.isVisible !== undefined ? section.isVisible : true,
    }));
  } else if (company.sections && Array.isArray(company.sections) && company.sections.length > 0) {
    // Old format - convert sections to content_sections
    contentSections = company.sections.map((section: any, index: number) => ({
      id: section.id || `sec-${Date.now()}-${index}`,
      type: section.type || 'custom',
      title: section.title || 'Untitled',
      content: section.content || '',
      order: section.order || index + 1,
      isVisible: true,
    }));
  }

  return {
    id: company._id || company.id,
    slug: company.slug || '',
    name: company.name || '',
    logo_url: logoUrl,
    banner_url: bannerUrl,
    culture_video_url: company.culture_video_url || company.cultureVideoUrl,
    primary_color: primaryColor,
    secondary_color: secondaryColor,
    tagline: company.tagline || '',
    description: description,
    content_sections: contentSections,
    is_published: company.is_published !== undefined ? company.is_published : false,
    created_at: company.created_at || company.createdAt || new Date().toISOString(),
    updated_at: company.updated_at || company.updatedAt || new Date().toISOString(),
  };
}
