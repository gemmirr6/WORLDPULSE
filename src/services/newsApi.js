const API_KEY = 'a5400e79844f6008c9d128ca86929f11';
const BASE_URL = 'https://gnews.io/api/v4';

const mapGNewsToNewsAPI = (articles) => {
  if (!articles) return [];
  return articles.map(article => ({
    ...article,
    urlToImage: article.image,
    source: article.source || { name: 'GNews' }
  }));
};

export const fetchTopHeadlines = async (category = 'general', page = 1, pageSize = 12) => {
  try {
    const response = await fetch(`${BASE_URL}/top-headlines?category=${category}&lang=en&page=${page}&max=${pageSize}&apikey=${API_KEY}`);
    const data = await response.json();
    if (data.errors) {
      throw new Error(data.errors[0] || data.message || 'API Error');
    }
    return {
      articles: mapGNewsToNewsAPI(data.articles),
      totalResults: data.totalArticles || 0
    };
  } catch (error) {
    console.error("Error fetching headlines:", error);
    return { articles: [], totalResults: 0 };
  }
};

export const searchArticles = async (query, page = 1, pageSize = 12) => {
  try {
    const response = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}&lang=en&page=${page}&max=${pageSize}&apikey=${API_KEY}`);
    const data = await response.json();
    if (data.errors) {
      throw new Error(data.errors[0] || data.message || 'API Error');
    }
    return {
      articles: mapGNewsToNewsAPI(data.articles),
      totalResults: data.totalArticles || 0
    };
  } catch (error) {
    console.error("Error searching articles:", error);
    return { articles: [], totalResults: 0 };
  }
};
