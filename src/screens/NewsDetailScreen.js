import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  useColorScheme,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { getTheme } from '../config/theme';
import { getNewsDetails } from '../services/api';

const { width } = Dimensions.get('window');

const formatRelativeTime = (datetime) => {
  if (!datetime) return '';
  const date = new Date(datetime);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) {
    return `${diffMins} মিনিট আগে`;
  } else if (diffHours < 24) {
    return `${diffHours} ঘণ্টা আগে`;
  } else if (diffDays < 7) {
    return `${diffDays} দিন আগে`;
  } else {
    return date.toLocaleDateString('bn-BD');
  }
};

const NewsDetailScreen = ({ route }) => {
  const { newsId } = route.params;
  const isDarkMode = useColorScheme() === 'dark';
  const theme = getTheme(isDarkMode);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newsDetail, setNewsDetail] = useState(null);

  useEffect(() => {
    const fetchNewsDetail = async () => {
      try {
        setError(null);
        const result = await getNewsDetails(newsId);

        if (result.success) {
          setNewsDetail(result.data);
        } else {
          setError(result.error);
        }
      } catch (err) {
        setError('Failed to load news details');
      } finally {
        setLoading(false);
      }
    };

    fetchNewsDetail();
  }, [newsId]);

  const stripHtmlTags = (html) => {
    if (!html) return '';
    return html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ');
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
      </View>
    );
  }

  if (!newsDetail) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: theme.background }]}>
        <Text style={[styles.errorText, { color: theme.text }]}>
          সংবাদ পাওয়া যায়নি
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}>
      {newsDetail.image && (
        <Image
          source={{ uri: newsDetail.image }}
          style={styles.image}
          resizeMode="cover"
        />
      )}

      <View style={styles.contentPadding}>
        <View style={[styles.categoryBadge, { backgroundColor: theme.primary }]}>
          <Text style={styles.categoryText}>{newsDetail.category_name}</Text>
        </View>

        <Text style={[styles.title, { color: theme.text }]}>
          {newsDetail.title}
        </Text>

        <View style={styles.metaContainer}>
          {newsDetail.author && (
            <Text style={[styles.author, { color: theme.textSecondary }]}>
              {newsDetail.author}
            </Text>
          )}
          <Text style={[styles.datetime, { color: theme.textSecondary }]}>
            {formatRelativeTime(newsDetail.datetime)}
          </Text>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        <Text style={[styles.details, { color: theme.text }]}>
          {stripHtmlTags(newsDetail.details)}
        </Text>
      </View>
    </ScrollView>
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
  contentContainer: {
    paddingBottom: 24,
  },
  contentPadding: {
    padding: 16,
  },
  image: {
    width: width,
    height: width * 0.6,
    backgroundColor: '#f0f0f0',
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    marginBottom: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    lineHeight: 32,
    marginBottom: 12,
  },
  metaContainer: {
    marginBottom: 16,
  },
  author: {
    fontSize: 14,
    marginBottom: 4,
    fontWeight: '500',
  },
  datetime: {
    fontSize: 13,
  },
  divider: {
    height: 1,
    marginBottom: 16,
  },
  details: {
    fontSize: 16,
    lineHeight: 26,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
});

export default NewsDetailScreen;
