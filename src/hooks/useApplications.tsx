import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/integrations/api/client';
import { JobApplication } from '@/types/careers';
import { toast } from 'sonner';

export function useMyApplications() {
  return useQuery({
    queryKey: ['my-applications'],
    queryFn: async () => {
      const { data } = await api.get('/applications/me');
      return data as JobApplication[];
    },
  });
}

export function useApplyToJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      jobId,
      coverLetter,
      resumeUrl,
    }: {
      jobId: string;
      coverLetter?: string;
      resumeUrl?: string;
    }) => {
      const { data } = await api.post('/applications', {
        jobId,
        coverLetter,
        resumeUrl,
      });
      return data as JobApplication;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-applications'] });
      toast.success('Application submitted successfully!');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to submit application');
    },
  });
}

export function useWithdrawApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (applicationId: string) => {
      await api.patch(`/applications/${applicationId}`, { status: 'withdrawn' });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-applications'] });
      toast.success('Application withdrawn');
    },
    onError: () => {
      toast.error('Failed to withdraw application');
    },
  });
}

export function useCheckExistingApplication(jobId: string | undefined) {
  const { data: allApplications } = useMyApplications();
  
  return useQuery({
    queryKey: ['application-check', jobId],
    queryFn: async () => {
      if (!jobId || !allApplications) return null;
      return allApplications.find((app) => app.job_id === jobId) || null;
    },
    enabled: !!jobId && !!allApplications,
    initialData: null,
  });
}
