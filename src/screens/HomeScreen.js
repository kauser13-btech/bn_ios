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
import { getTopNews } from '../services/api';
import NewsCard from '../components/NewsCard';

const HomeScreen = () => {
  const isDarkMode = useColorScheme() === 'dark';
  const theme = getTheme(isDarkMode);
  const navigation = useNavigation();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [news, setNews] = useState([]);

  const fetchData = async () => {
    try {
      setError(null);
      const result = await getTopNews();

      if (result.success) {
        setNews(result.data || []);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to load news');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const handleNewsPress = (item) => {
    navigation.navigate('NewsDetail', { newsId: item.id });
  };

  const renderNewsItem = ({ item }) => (
    <NewsCard item={item} onPress={handleNewsPress} />
  );

  const renderHeader = () => (
    <View>
      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        শীর্ষ সংবাদ
      </Text>
    </View>
  );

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
      <FlatList
        data={news}
        renderItem={renderNewsItem}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
            colors={[theme.primary]}
          />
        }
      />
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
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
});

export default HomeScreen;
