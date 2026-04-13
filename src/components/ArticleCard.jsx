import React from 'react';
import { formatDistanceToNow } from 'date-fns';

const ArticleCard = ({ article }) => {
  const imageUrl = article.urlToImage || 'https://images.unsplash.com/photo-1546422904-90eab23c3d7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80';
  
  return (
    <a href={article.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col h-full bg-white dark:bg-brand-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-brand-red/30 dark:hover:border-brand-red/30 hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {article.source?.name && (
          <div className="absolute top-4 left-4">
            <span className="bg-black/70 backdrop-blur-md text-white text-xs font-semibold px-2 py-1 rounded shadow-sm">
              {article.source.name}
            </span>
          </div>
        )}
      </div>
      
      <div className="flex-1 p-5 flex flex-col">
        <h2 className="text-xl font-bold leading-snug text-gray-900 dark:text-gray-100 mb-2 line-clamp-3 group-hover:text-brand-red transition-colors duration-200">
          {article.title}
        </h2>
        
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mb-4 flex-1">
          {article.description || 'Click to read full story...'}
        </p>
        
        <div className="flex items-center justify-between text-xs font-medium text-gray-500 dark:text-gray-400 mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
          <span className="truncate max-w-[120px]">
            {article.author || 'Editorial Staff'}
          </span>
          <span>
            {article.publishedAt ? formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true }) : ''}
          </span>
        </div>
      </div>
    </a>
  );
};

export default ArticleCard;
