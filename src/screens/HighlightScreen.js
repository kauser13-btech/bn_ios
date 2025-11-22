import React from 'react';
import NewsListScreen from '../components/NewsListScreen';
import { getHighlight } from '../services/api';

const HighlightScreen = () => {
  return <NewsListScreen fetchDataFunc={getHighlight} title="বিশেষ সংবাদ" />;
};

export default HighlightScreen;
