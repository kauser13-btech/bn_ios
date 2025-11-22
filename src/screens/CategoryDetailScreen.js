import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  FlatList,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getTheme } from '../config/theme';
import { getCategoryNewsById } from '../services/api';
import NewsCard from '../components/NewsCard';

const CategoryDetailScreen = ({ route }) => {
  const { categoryId, categoryTitle } = route.params;
  const isDarkMode = useColorScheme() === 'dark';
  const theme = getTheme(isDarkMode);
  const navigation = useNavigation();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [news, setNews] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchData = async (pageNumber = 1, isRefreshing = false) => {
    try {
      setError(null);

      if (pageNumber === 1 && !isRefreshing) {
        setLoading(true);
      }

      const result = await getCategoryNewsById(categoryId, pageNumber);

      if (result.success) {
        if (pageNumber === 1) {
          setNews(result.data);
        } else {
          setNews(prevNews => [...prevNews, ...result.data]);
        }
        setHasMore(result.hasMore);
        setPage(pageNumber);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to load news');
    } finally {
      setLoading(false);
      setRefreshing(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchData(1);
  }, [categoryId]);

  const onRefresh = () => {
    setRefreshing(true);
    setPage(1);
    setHasMore(true);
    fetchData(1, true);
  };

  const loadMore = () => {
    if (!loadingMore && hasMore && !loading) {
      setLoadingMore(true);
      fetchData(page + 1);
    }
  };

  const handleNewsPress = (item) => {
    navigation.navigate('NewsDetail', { newsId: item.id });
  };

  const renderNewsItem = ({ item }) => (
    <NewsCard item={item} onPress={handleNewsPress} />
  );

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={theme.primary} />
      </View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={[styles.loadingText, { color: theme.text }]}>
          সংবাদ লোড হচ্ছে...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: theme.background }]}>
        <Text style={[styles.errorText, { color: theme.primary }]}>{error}</Text>
        <Text
          style={[styles.retryText, { color: theme.text }]}
          onPress={fetchData}>
          আবার চেষ্টা করুন
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {news.length === 0 && !loading ? (
        <View style={styles.centerContainer}>
          <Text style={[styles.emptyText, { color: theme.text }]}>
            এই বিভাগে কোনো সংবাদ নেই
          </Text>
        </View>
      ) : (
        <FlatList
          data={news}
          renderItem={renderNewsItem}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          contentContainerStyle={styles.listContent}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={theme.primary}
              colors={[theme.primary]}
            />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: 16,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
  errorText: {
    fontSize: 16,
    marginBottom: 12,
  },
  retryText: {
    fontSize: 16,
    textDecorationLine: 'underline',
  },
  emptyText: {
    fontSize: 16,
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: 'center',
  },
});

export default CategoryDetailScreen;
