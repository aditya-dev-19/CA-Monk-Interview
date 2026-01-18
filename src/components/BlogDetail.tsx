import { useBlog } from '@/hooks/useBlog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';

interface BlogDetailProps {
    blogId: string | null;
}

export function BlogDetail({ blogId }: BlogDetailProps) {
    const { data: blog, isLoading, error } = useBlog(blogId);

    if (!blogId) {
        return (
            <div className="flex items-center justify-center h-full">
                <Card className="max-w-md">
                    <CardHeader>
                        <CardTitle>No Blog Selected</CardTitle>
                        <CardDescription>
                            Select a blog from the list to view its details
                        </CardDescription>
                    </CardHeader>
                </Card>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-full">
                <Card className="border-destructive max-w-md">
                    <CardHeader>
                        <CardTitle className="text-destructive">Error Loading Blog</CardTitle>
                        <CardDescription>
                            {error instanceof Error ? error.message : 'Failed to load blog details'}
                        </CardDescription>
                    </CardHeader>
                </Card>
            </div>
        );
    }

    if (isLoading) {
        return (
            <ScrollArea className="h-full">
                <div className="p-6 space-y-4">
                    <Skeleton className="h-64 w-full rounded-lg" />
                    <Skeleton className="h-8 w-3/4" />
                    <div className="flex gap-2">
                        <Skeleton className="h-6 w-20" />
                        <Skeleton className="h-6 w-20" />
                    </div>
                    <Skeleton className="h-4 w-32" />
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                </div>
            </ScrollArea>
        );
    }

    if (!blog) {
        return null;
    }

    return (
        <ScrollArea className="h-full">
            <div className="p-6 space-y-6">
                {/* Cover Image */}
                <div className="relative w-full h-64 md:h-80 rounded-lg overflow-hidden border border-border">
                    <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Blog Header */}
                <div className="space-y-4">
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                        {blog.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex flex-wrap gap-2">
                            {blog.category.map((cat) => (
                                <Badge key={cat} variant="default">
                                    {cat}
                                </Badge>
                            ))}
                        </div>
                        <span className="text-muted-foreground">•</span>
                        <time className="text-sm text-muted-foreground">
                            {new Date(blog.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                            })}
                        </time>
                    </div>

                    <p className="text-lg text-muted-foreground">{blog.description}</p>
                </div>

                {/* Blog Content */}
                <Card>
                    <CardContent className="pt-6">
                        <div className="prose prose-invert max-w-none">
                            {blog.content.split('\n\n').map((paragraph, index) => (
                                <p key={index} className="mb-4 leading-relaxed">
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </ScrollArea>
    );
}
