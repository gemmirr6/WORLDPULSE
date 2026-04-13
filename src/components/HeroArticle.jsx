import React from 'react';
import { formatDistanceToNow } from 'date-fns';

const HeroArticle = ({ article }) => {
  if (!article) return null;

  const imageUrl = article.urlToImage || 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80';
  
  return (
    <a href={article.url} target="_blank" rel="noopener noreferrer" className="block w-full group relative overflow-hidden rounded-2xl md:rounded-3xl shadow-xl transition-all duration-300 hover:shadow-brand-red/20 hover:shadow-2xl mb-12 cursor-pointer mt-6">
      <div className="relative h-[400px] md:h-[500px] lg:h-[600px] w-full overflow-hidden">
        <img 
          src={imageUrl} 
          alt={article.title} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"></div>
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 lg:p-12 text-white">
          <div className="flex items-center space-x-3 mb-4">
            {article.source?.name && (
              <span className="bg-brand-red px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm shadow-sm">
                {article.source.name}
              </span>
            )}
            {article.publishedAt && (
              <span className="text-sm text-gray-300 font-medium">
                {formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}
              </span>
            )}
          </div>
          
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 tracking-tight drop-shadow-md">
            {article.title}
          </h1>
          
          {article.description && (
            <p className="hidden md:block max-w-3xl text-lg text-gray-200 line-clamp-2 md:line-clamp-3 mb-4 font-light">
              {article.description}
            </p>
          )}

          {article.author && (
            <p className="text-sm text-gray-400 font-medium tracking-wide">
              By {article.author}
            </p>
          )}
        </div>
      </div>
    </a>
  );
};

export default HeroArticle;
