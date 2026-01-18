import { useQuery } from '@tanstack/react-query';
import { fetchBlogs } from '@/lib/api';

export function useBlogs() {
    return useQuery({
        queryKey: ['blogs'],
        queryFn: fetchBlogs,
    });
}
