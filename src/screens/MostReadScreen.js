import React from 'react';
import NewsListScreen from '../components/NewsListScreen';
import { getMostRead } from '../services/api';

const MostReadScreen = () => {
  return <NewsListScreen fetchDataFunc={getMostRead} title="সর্বাধিক পঠিত" />;
};

export default MostReadScreen;
