import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  SectionList,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { getTheme } from '../config/theme';
import { getCategoryNews } from '../services/api';
import NewsCard from '../components/NewsCard';

const CategoryNewsScreen = () => {
  const isDarkMode = useColorScheme() === 'dark';
  const theme = getTheme(isDarkMode);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [sections, setSections] = useState([]);

  const fetchData = async () => {
    try {
      setError(null);
      const result = await getCategoryNews();

      if (result.success) {
        const formattedSections = result.data.map((category) => ({
          title: category.category_name,
          data: category.news || [],
        }));
        setSections(formattedSections);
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
    console.log('News clicked:', item.title);
    // TODO: Navigate to news detail screen
  };

  const renderItem = ({ item }) => (
    <NewsCard item={item} onPress={handleNewsPress} />
  );

  const renderSectionHeader = ({ section }) => (
    <View style={[styles.sectionHeader, { backgroundColor: theme.primary }]}>
      <Text style={styles.sectionHeaderText}>{section.title}</Text>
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
      <SectionList
        sections={sections}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={true}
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
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 8,
    marginHorizontal: -16,
    marginTop: 8,
  },
  sectionHeaderText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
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

export default CategoryNewsScreen;
