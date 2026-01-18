import { useState } from 'react';
import { BlogList } from '@/components/BlogList';
import { BlogDetail } from '@/components/BlogDetail';
import { CreateBlogForm } from '@/components/CreateBlogForm';

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-primary">CA Monk Blog</h1>
            <p className="text-sm text-muted-foreground">
              Insights on Finance, Technology, and Career Growth
            </p>
          </div>
          <CreateBlogForm />
        </div>
      </header>

      {/* Main Content - Two Panel Layout */}
      <main className="container mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[calc(100vh-120px)]">
          {/* Left Panel - Blog List */}
          <div className="border border-border rounded-lg bg-card overflow-hidden">
            <BlogList
              onSelectBlog={setSelectedBlogId}
              selectedBlogId={selectedBlogId}
            />
          </div>

          {/* Right Panel - Blog Detail */}
          <div className="border border-border rounded-lg bg-card overflow-hidden">
            <BlogDetail blogId={selectedBlogId} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
