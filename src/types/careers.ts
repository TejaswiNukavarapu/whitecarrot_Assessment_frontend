export interface Company {
  id: string;
  slug: string;
  name: string;
  logo_url?: string;
  banner_url?: string;
  culture_video_url?: string;
  primary_color: string;
  secondary_color: string;
  tagline?: string;
  description?: string;
  content_sections: ContentSection[];
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContentSection {
  id: string;
  type: 'about' | 'culture' | 'benefits' | 'team' | 'values' | 'custom';
  title: string;
  content: string;
  order: number;
  isVisible: boolean;
}

export interface Job {
  id: string;
  company_id: string;
  title: string;
  department: string;
  location: string;
  employment_type: 'full-time' | 'part-time' | 'contract' | 'internship' | 'remote';
  description: string;
  requirements: string[];
  benefits: string[];
  salary_range?: string;
  is_active: boolean;
  posted_at: string;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface UserRole {
  id: string;
  user_id: string;
  role: 'admin' | 'recruiter' | 'candidate';
}

export interface JobApplication {
  id: string;
  job_id: string;
  candidate_id: string;
  status: 'pending' | 'reviewing' | 'interview' | 'offered' | 'rejected' | 'withdrawn';
  resume_url?: string;
  cover_letter?: string;
  applied_at: string;
  updated_at: string;
  job?: Job;
  candidate?: Profile;
}

export interface CompanyMember {
  id: string;
  company_id: string;
  user_id: string;
  created_at: string;
}
