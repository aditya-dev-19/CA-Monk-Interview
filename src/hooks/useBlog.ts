import { useQuery } from '@tanstack/react-query';
import { fetchBlogById } from '@/lib/api';

export function useBlog(id: string | null) {
    return useQuery({
        queryKey: ['blog', id],
        queryFn: () => fetchBlogById(id!),
        enabled: !!id,
    });
}
