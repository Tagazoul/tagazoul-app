// components/ProjectsTab.tsx

import React, { useState, useEffect } from 'react';
import { Skeleton } from './ui/skeleton';
import { ArticleCard } from './ArticleCard';
import { Button } from './ui/button';
import { Card } from "@/components/ui/card";
type Article = {
  id: string;
  title: string;
  description: string;
  date: string;
  slug: string; // Add slug to the type
};

// Skeleton component for article cards
function SkeletonArticleCard() {
  return (
    <Card className="block p-6 bg-white rounded-lg border border-gray-200 shadow-md">
      <div className="space-y-4">
        <Skeleton className="h-7 w-3/4 rounded" />
        <Skeleton className="h-4 w-1/3 rounded" />
        <Skeleton className="h-5 w-full rounded" />
        <Skeleton className="h-5 w-5/6 rounded" />
      </div>
    </Card>
  );
}

const ProjectsTab: React.FC = () => {
  const [articles, setArticles] = useState<Article[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [ArticleContent, setArticleContent] = useState<React.ComponentType | null>(null);
  const [articleLoading, setArticleLoading] = useState(false);

  const fetchArticles = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const response = await fetch('/api/blog');
      if (!response.ok) {
        throw new Error('Failed to retrieve articles');
      }
      const data = await response.json();
      const article_data = data.map((article: any) => ({
        id: article.slug,
        title: article.title,
        description: article.description,
        date: article.date,
        slug: article.slug,
      }));
      setArticles(article_data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to retrieve articles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  useEffect(() => {
    if (selectedArticle) {
      setArticleLoading(true);
      const importArticle = async () => {
        try {
          await new Promise(resolve => setTimeout(resolve, 500));
          const { default: Post } = await import(`@/content/${selectedArticle.slug}.mdx`);
          setArticleContent(() => Post);
        } catch (e) {
          console.error("Failed to load article content", e);
          setError("Failed to load article content.");
          // Also clear selected article so we go back to the list
          setSelectedArticle(null);
        } finally {
          setArticleLoading(false);
        }
      };
      importArticle();
    }
  }, [selectedArticle]);

  const handleArticleClick = (article: Article) => {
    setSelectedArticle(article);
  };

  const handleCloseArticle = () => {
    setSelectedArticle(null);
    setArticleContent(null);
  };

  if (selectedArticle) {
    return (
      <div className="container mx-auto p-8">
        {articleLoading || !ArticleContent ? (
          <div className="max-w-6xl mx-auto">
            <Card className="block p-6">
              <div className="space-y-4">
                <Skeleton className="h-8 w-1/2 rounded" />
                <Skeleton className="h-4 w-full rounded" />
                <Skeleton className="h-4 w-full rounded" />
                <Skeleton className="h-4 w-3/4 rounded" />
              </div>
            </Card>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            <ArticleCard title={selectedArticle.title} date={selectedArticle.date} onClose={handleCloseArticle}>
              <ArticleContent />
            </ArticleCard>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h2 className="text-3xl font-bold mb-6 text-center">Articles</h2>
      <div className="max-w-4xl mx-auto">
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <SkeletonArticleCard key={item} />
            ))}
          </div>
        )}
        {error && <p className="text-center text-red-500">{error}</p>}
        {!loading && articles && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((article) => (
              <div
                key={article.id}
                onClick={() => handleArticleClick(article)}
                className="block p-6 bg-white rounded-lg border border-gray-200 shadow-md hover:shadow-xl hover:scale-105 transform transition-all duration-300 ease-in-out cursor-pointer dark:bg-gray-800 dark:border-gray-700 animate-slide-in-bottom"
              >
                <h3 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{article.title}</h3>
                <p className="font-normal text-gray-500 mb-3 dark:text-gray-400">{new Date(article.date).toLocaleDateString()}</p>
                <p className="font-normal text-gray-700 dark:text-gray-300">{article.description}</p>
              </div>
            ))}
          </div>
        )}
        {articles?.length === 0 && !loading && (
          <p className="text-center text-gray-500 dark:text-gray-400">No articles found.</p>
        )}
      </div>
    </div>
  );
};

export default ProjectsTab;