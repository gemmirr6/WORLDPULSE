import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryTabs from '../components/CategoryTabs';
import HeroArticle from '../components/HeroArticle';
import ArticleCard from '../components/ArticleCard';
import { fetchTopHeadlines, searchArticles } from '../services/newsApi';
import { Loader2 } from 'lucide-react';

const HomePage = ({ onCategoryChange }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q');
  
  const [articles, setArticles] = useState([]);
  const [heroArticle, setHeroArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [category, setCategory] = useState('general');

  useEffect(() => {
    // Reset state when query or category changes
    setArticles([]);
    setHeroArticle(null);
    setPage(1);
    setHasMore(true);
    if (!query) {
      loadData(category, 1, true);
    } else {
      loadSearchData(query, 1, true);
    }
  }, [category, query]);

  const loadData = async (cat, pageNum, isInitial) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTopHeadlines(cat, pageNum);
      const fetchedArticles = data.articles.filter(a => a.title && a.title !== '[Removed]');
      
      if (isInitial && fetchedArticles.length > 0) {
        setHeroArticle(fetchedArticles[0]);
        setArticles(fetchedArticles.slice(1));
      } else {
        setArticles(prev => [...prev, ...fetchedArticles]);
      }
      
      setHasMore(data.totalResults > (isInitial ? fetchedArticles.length : articles.length + fetchedArticles.length));
    } catch (err) {
      setError(err.message || 'Failed to fetch articles. Free tier of NewsAPI blocks CORS on client-side fetching in some contexts.');
    } finally {
      setLoading(false);
    }
  };

  const loadSearchData = async (searchQuery, pageNum, isInitial) => {
    setLoading(true);
    setError(null);
    try {
      const data = await searchArticles(searchQuery, pageNum);
      const fetchedArticles = data.articles.filter(a => a.title && a.title !== '[Removed]');
      
      if (isInitial && fetchedArticles.length > 0) {
        setHeroArticle(fetchedArticles[0]); // highest relevance
        setArticles(fetchedArticles.slice(1));
      } else {
        setArticles(prev => [...prev, ...fetchedArticles]);
      }
      
      setHasMore(data.totalResults > (isInitial ? fetchedArticles.length : articles.length + fetchedArticles.length));
    } catch (err) {
      setError(err.message || 'Failed to search articles.');
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    if (query) {
      loadSearchData(query, nextPage, false);
    } else {
      loadData(category, nextPage, false);
    }
  };

  const handleCategorySelect = (newCategory) => {
    if (query) {
      searchParams.delete('q');
      setSearchParams(searchParams);
    }
    setCategory(newCategory);
    if (onCategoryChange) {
      onCategoryChange(newCategory);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-brand-dark transition-colors duration-200 flex flex-col">
      {!query && (
        <CategoryTabs 
          selectedCategory={category} 
          onSelectCategory={handleCategorySelect} 
        />
      )}
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {query && (
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Search Results for: <span className="text-brand-red">"{query}"</span>
            </h1>
          </div>
        )}

        {error ? (
          <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-brand-red p-6 rounded-md mb-8">
            <h3 className="text-lg font-medium text-red-800 dark:text-red-200">Error Loading Content</h3>
            <p className="mt-2 text-red-700 dark:text-red-300">{error}</p>
          </div>
        ) : (
          <>
            {/* Hero Section */}
            {(loading && page === 1) ? (
              <div className="h-[400px] md:h-[500px] w-full bg-gray-200 dark:bg-gray-800 animate-pulse rounded-3xl mb-12 flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-gray-400" />
              </div>
            ) : heroArticle && (
              <HeroArticle article={heroArticle} />
            )}

            {/* Grid Section */}
            {articles.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {articles.map((article, idx) => (
                  <ArticleCard key={`${article.url}-${idx}`} article={article} />
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && !heroArticle && articles.length === 0 && (
              <div className="text-center py-20">
                <h3 className="text-2xl font-semibold text-gray-500 dark:text-gray-400">No articles found.</h3>
                <p className="mt-2 text-gray-400">Try a different category or search term.</p>
              </div>
            )}

            {/* Load More Button */}
            {hasMore && articles.length > 0 && (
              <div className="mt-12 flex justify-center">
                <button
                  onClick={handleLoadMore}
                  disabled={loading}
                  className="px-8 py-3 bg-white dark:bg-brand-card text-brand-red border-2 border-brand-red hover:bg-brand-red hover:text-white dark:hover:bg-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red focus:ring-offset-2 dark:focus:ring-offset-brand-dark rounded-full font-semibold tracking-wide transition-all duration-300 shadow-sm flex items-center shadow-brand-red/10"
                >
                  {loading && page > 1 ? (
                    <><Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" /> Loading...</>
                  ) : (
                    'Load More Articles'
                  )}
                </button>
              </div>
            )}
            
            {/* Center loader for initial load when no hero is there yet */}
            {loading && page > 1 && articles.length === 0 && (
              <div className="w-full flex justify-center py-10">
                 <Loader2 className="w-8 h-8 animate-spin text-brand-red" />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default HomePage;
