const API_BASE_URL = 'https://bnadbnmin.bgwebserver.com/api';

const fetchWithTimeout = async (url, options = {}, timeout = 10000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.headers,
      },
    });
    clearTimeout(id);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    clearTimeout(id);

    // Better error messages
    if (error.name === 'AbortError') {
      throw new Error('Request timeout - please check your connection');
    }
    if (error.message.includes('Network request failed')) {
      throw new Error('No internet connection - please check your network');
    }

    throw error;
  }
};

export const getHomeData = async () => {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/home`);
    return {
      success: true,
      data: data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to fetch data',
    };
  }
};

export const getTopNews = async () => {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/home`);
    return {
      success: true,
      data: data.top_news || [],
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to fetch top news',
    };
  }
};

export const getLatestNews = async () => {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/home`);
    return {
      success: true,
      data: data.latest_news || [],
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to fetch latest news',
    };
  }
};

export const getCategoryNews = async () => {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/home`);
    return {
      success: true,
      data: data.all_cat_news || [],
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to fetch category news',
    };
  }
};

export const getHighlight = async () => {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/home`);
    return {
      success: true,
      data: data.highlight || [],
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to fetch highlight',
    };
  }
};

export const getMostRead = async () => {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/home`);
    return {
      success: true,
      data: data.most_read || [],
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to fetch most read',
    };
  }
};

export const getMenuList = async () => {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/menu_list`);
    return {
      success: true,
      data: data.online || [],
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to fetch menu list',
    };
  }
};

export const getCategoryNewsById = async (categoryId, page = 1) => {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/categorynews/${categoryId}?page=${page}`);
    return {
      success: true,
      data: data.cat_news || [],
      hasMore: data.hasMorePages || false,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to fetch category news',
    };
  }
};

export const getNewsDetails = async (newsId) => {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/news_details/${newsId}`);
    return {
      success: true,
      data: data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to fetch news details',
    };
  }
};
