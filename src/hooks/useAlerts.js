import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAppStore } from '@/store/useAppStore';
import toast from 'react-hot-toast';

export function useAlerts() {
  const { isAuthenticated } = useAppStore();
  const qc = useQueryClient();

  const query = useQuery({
    queryKey: ['alerts'],
    enabled: isAuthenticated,
    queryFn: async () => {
      const res = await fetch('/api/alerts');

      if (!res.ok) throw new Error('Failed to fetch alerts');

      return res.json();
    },
  });

  const create = useMutation({
    mutationFn: async (data) => {
      const res = await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error('Failed to create alert');

      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['alerts'] });
      toast.success('Alert created!');
    },
    onError: () => toast.error('Failed to create alert'),
  });

  const remove = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`/api/alerts/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Failed to delete alert');
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['alerts'] });
      toast.success('Alert removed');
    },
  });

  return { ...query, create, remove };
}