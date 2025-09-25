import React from 'react';
import {Link} from 'react-router-dom';
const NewsCard = ({ article }) => {
  const { source, author, title, description, url, urlToImage, publishedAt } = article;

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-900 hover:scale-105 transition-all rounded-xl shadow-md overflow-hidden hover:shadow-lg duration-300">
      {/* Image */}
      {urlToImage && (
        <img
          src={urlToImage}
          alt={title}
          className="w-full h-48 object-cover bg-gray-400"
        />
        
      )}

      {/* Content */}
      <div className="p-4">
        <Link to={url}>
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
          {title}
        </h2>
        </Link>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 line- clamp-3">
          {description?.length > 100 ? description.slice(0, 100) + "..." : description}
        </p>
        <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
          <span>{author || "Unknown Source"}</span>
          <span>{new Date(publishedAt).toLocaleDateString()}</span>
        </div>
        <div className='mx-1 text-xs text-blue-500 font-medium'>
            Source: {source.name}

        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-3 text-blue-600 dark:text-blue-400 hover:underline"
        >
          Read more →
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
