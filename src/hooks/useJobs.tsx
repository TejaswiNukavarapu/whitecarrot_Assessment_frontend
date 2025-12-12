import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/integrations/api/client';
import { Job } from '@/types/careers';
import { toast } from 'sonner';

export function useJobs(companyId?: string) {
  return useQuery({
    queryKey: ['jobs', companyId],
    queryFn: async () => {
      const { data } = await api.get('/jobs', {
        params: { companyId, active: true },
      });
      return (data || []) as Job[];
    },
    enabled: companyId !== undefined,
  });
}

export function useJobsByCompanySlug(slug: string | undefined) {
  return useQuery({
    queryKey: ['jobs-by-slug', slug],
    queryFn: async () => {
      if (!slug) return [];
      const { data } = await api.get(`/jobs/slug/${slug}`);
      return (data || []) as Job[];
    },
    enabled: !!slug,
  });
}

export function useCompanyJobs() {
  const queryClient = useQueryClient();

  const { data: jobs = [], isLoading } = useQuery({
    queryKey: ['my-company-jobs'],
    queryFn: async () => {
      const { data: me } = await api.get('/auth/me');
      if (!me.company) return [];
      const { data } = await api.get(`/jobs/company/${me.company._id || me.company.id}`);
      return (data || []) as Job[];
    },
  });

  const createJobMutation = useMutation({
    mutationFn: async (job: Omit<Job, 'id' | 'created_at' | 'updated_at' | 'posted_at'>) => {
      const { data } = await api.post('/jobs', job);
      return data as Job;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-company-jobs'] });
      toast.success('Job created successfully');
    },
    onError: (error) => {
      console.error('Error creating job:', error);
      toast.error('Failed to create job');
    },
  });

  const updateJobMutation = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Job> & { id: string }) => {
      const { data } = await api.patch(`/jobs/${id}`, updates);
      return data as Job;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-company-jobs'] });
      toast.success('Job updated successfully');
    },
    onError: (error) => {
      console.error('Error updating job:', error);
      toast.error('Failed to update job');
    },
  });

  const deleteJobMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/jobs/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-company-jobs'] });
      toast.success('Job deleted successfully');
    },
    onError: (error) => {
      console.error('Error deleting job:', error);
      toast.error('Failed to delete job');
    },
  });

  return {
    jobs,
    isLoading,
    createJob: createJobMutation.mutate,
    updateJob: updateJobMutation.mutate,
    deleteJob: deleteJobMutation.mutate,
    isCreating: createJobMutation.isPending,
    isUpdating: updateJobMutation.isPending,
    isDeleting: deleteJobMutation.isPending,
  };
}
