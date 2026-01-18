import type { Blog, CreateBlogInput } from './types';

const API_BASE_URL = 'http://localhost:3001';

export async function fetchBlogs(): Promise<Blog[]> {
    const response = await fetch(`${API_BASE_URL}/blogs`);
    if (!response.ok) {
        throw new Error('Failed to fetch blogs');
    }
    return response.json();
}

export async function fetchBlogById(id: string): Promise<Blog> {
    const response = await fetch(`${API_BASE_URL}/blogs/${id}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch blog with id ${id}`);
    }
    return response.json();
}

export async function createBlog(data: CreateBlogInput): Promise<Blog> {
    const newBlog = {
        ...data,
        date: new Date().toISOString(),
    };

    const response = await fetch(`${API_BASE_URL}/blogs`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(newBlog),
    });

    if (!response.ok) {
        throw new Error('Failed to create blog');
    }

    return response.json();
}
