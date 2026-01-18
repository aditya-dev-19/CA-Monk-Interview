import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createBlog } from '@/lib/api';
import type { CreateBlogInput } from '@/lib/types';

export function useCreateBlog() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateBlogInput) => createBlog(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
        },
    });
}
