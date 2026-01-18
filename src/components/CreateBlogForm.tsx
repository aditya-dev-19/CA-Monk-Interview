import { useState } from 'react';
import { useCreateBlog } from '@/hooks/useCreateBlog';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Plus, X } from 'lucide-react';

const AVAILABLE_CATEGORIES = ['FINANCE', 'TECH', 'CAREER', 'EDUCATION', 'REGULATIONS', 'LIFESTYLE'];

export function CreateBlogForm() {
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [content, setContent] = useState('');
    const [coverImage, setCoverImage] = useState('');
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [categoryInput, setCategoryInput] = useState('');

    const { mutate: createBlog, isPending, isSuccess, isError } = useCreateBlog();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!title || !description || !content || selectedCategories.length === 0) {
            return;
        }

        createBlog(
            {
                title,
                description,
                content,
                coverImage: coverImage || 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
                category: selectedCategories,
            },
            {
                onSuccess: () => {
                    // Reset form
                    setTitle('');
                    setDescription('');
                    setContent('');
                    setCoverImage('');
                    setSelectedCategories([]);
                    setCategoryInput('');
                    setOpen(false);
                },
            }
        );
    };

    const addCategory = (category: string) => {
        const upperCategory = category.toUpperCase();
        if (upperCategory && !selectedCategories.includes(upperCategory)) {
            setSelectedCategories([...selectedCategories, upperCategory]);
            setCategoryInput('');
        }
    };

    const removeCategory = (category: string) => {
        setSelectedCategories(selectedCategories.filter((c) => c !== category));
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Create Blog
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Create New Blog</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to create a new blog post.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Title */}
                    <div className="space-y-2">
                        <Label htmlFor="title">Title *</Label>
                        <Input
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter blog title"
                            required
                        />
                    </div>

                    {/* Categories */}
                    <div className="space-y-2">
                        <Label htmlFor="category">Categories *</Label>
                        <div className="flex gap-2">
                            <Input
                                id="category"
                                value={categoryInput}
                                onChange={(e) => setCategoryInput(e.target.value)}
                                placeholder="Type or select category"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        addCategory(categoryInput);
                                    }
                                }}
                            />
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={() => addCategory(categoryInput)}
                            >
                                Add
                            </Button>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {AVAILABLE_CATEGORIES.map((cat) => (
                                <Badge
                                    key={cat}
                                    variant={selectedCategories.includes(cat) ? 'default' : 'outline'}
                                    className="cursor-pointer"
                                    onClick={() => {
                                        if (selectedCategories.includes(cat)) {
                                            removeCategory(cat);
                                        } else {
                                            addCategory(cat);
                                        }
                                    }}
                                >
                                    {cat}
                                </Badge>
                            ))}
                        </div>
                        {selectedCategories.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2">
                                {selectedCategories.map((cat) => (
                                    <Badge key={cat} className="gap-1">
                                        {cat}
                                        <X
                                            className="h-3 w-3 cursor-pointer"
                                            onClick={() => removeCategory(cat)}
                                        />
                                    </Badge>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <Label htmlFor="description">Description *</Label>
                        <Textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Enter a short description"
                            rows={3}
                            required
                        />
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                        <Label htmlFor="content">Content *</Label>
                        <Textarea
                            id="content"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Enter the full blog content"
                            rows={8}
                            required
                        />
                    </div>

                    {/* Cover Image URL */}
                    <div className="space-y-2">
                        <Label htmlFor="coverImage">Cover Image URL</Label>
                        <Input
                            id="coverImage"
                            type="url"
                            value={coverImage}
                            onChange={(e) => setCoverImage(e.target.value)}
                            placeholder="https://example.com/image.jpg (optional)"
                        />
                        <p className="text-xs text-muted-foreground">
                            Leave empty to use a default image
                        </p>
                    </div>

                    {/* Error/Success Messages */}
                    {isError && (
                        <div className="text-sm text-destructive">
                            Failed to create blog. Please try again.
                        </div>
                    )}
                    {isSuccess && (
                        <div className="text-sm text-green-500">
                            Blog created successfully!
                        </div>
                    )}

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isPending}>
                            {isPending ? 'Creating...' : 'Create Blog'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
