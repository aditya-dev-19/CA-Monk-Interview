import { useState } from 'react';
import { useBlogs } from '@/hooks/useBlogs';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Blog } from '@/lib/types';

interface BlogListProps {
    onSelectBlog: (blogId: string) => void;
    selectedBlogId: string | null;
}

export function BlogList({ onSelectBlog, selectedBlogId }: BlogListProps) {
    const { data: blogs, isLoading, error } = useBlogs();
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    // Get unique categories
    const categories = blogs
        ? Array.from(new Set(blogs.flatMap((blog) => blog.category)))
        : [];

    // Filter blogs by category
    const filteredBlogs = blogs?.filter((blog) =>
        selectedCategory === 'all' || blog.category.includes(selectedCategory)
    );

    if (error) {
        return (
            <div className="flex items-center justify-center h-full">
                <Card className="border-destructive">
                    <CardHeader>
                        <CardTitle className="text-destructive">Error Loading Blogs</CardTitle>
                        <CardDescription>
                            {error instanceof Error ? error.message : 'Failed to load blogs'}
                        </CardDescription>
                    </CardHeader>
                </Card>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            {/* Category Filter */}
            <div className="p-4 border-b border-border">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                                {category}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Blog List */}
            <ScrollArea className="flex-1">
                <div className="p-4 space-y-4">
                    {isLoading ? (
                        // Loading skeletons
                        Array.from({ length: 5 }).map((_, i) => (
                            <Card key={i}>
                                <CardHeader>
                                    <Skeleton className="h-4 w-24 mb-2" />
                                    <Skeleton className="h-6 w-full mb-2" />
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-3/4" />
                                </CardHeader>
                            </Card>
                        ))
                    ) : filteredBlogs && filteredBlogs.length > 0 ? (
                        filteredBlogs.map((blog: Blog) => (
                            <Card
                                key={blog.id}
                                className={`cursor-pointer transition-all hover:border-primary ${selectedBlogId === blog.id ? 'border-primary bg-accent' : ''
                                    }`}
                                onClick={() => onSelectBlog(blog.id)}
                            >
                                <CardHeader>
                                    <div className="flex flex-wrap gap-2 mb-2">
                                        {blog.category.map((cat) => (
                                            <Badge key={cat} variant="secondary" className="text-xs">
                                                {cat}
                                            </Badge>
                                        ))}
                                    </div>
                                    <CardTitle className="text-lg line-clamp-2">{blog.title}</CardTitle>
                                    <CardDescription className="line-clamp-2">
                                        {blog.description}
                                    </CardDescription>
                                    <div className="text-xs text-muted-foreground mt-2">
                                        {new Date(blog.date).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })}
                                    </div>
                                </CardHeader>
                            </Card>
                        ))
                    ) : (
                        <Card>
                            <CardHeader>
                                <CardTitle>No Blogs Found</CardTitle>
                                <CardDescription>
                                    No blogs match the selected category.
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    )}
                </div>
            </ScrollArea>
        </div>
    );
}
