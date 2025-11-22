import React from 'react';
import NewsListScreen from '../components/NewsListScreen';
import { getLatestNews } from '../services/api';

const LatestNewsScreen = () => {
  return <NewsListScreen fetchDataFunc={getLatestNews} title="সর্বশেষ সংবাদ" />;
};

export default LatestNewsScreen;
