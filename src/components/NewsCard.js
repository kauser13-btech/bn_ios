import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, useColorScheme } from 'react-native';
import { getTheme } from '../config/theme';

const NewsCard = ({ item, onPress }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const theme = getTheme(isDarkMode);

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}
      onPress={() => onPress && onPress(item)}
      activeOpacity={0.7}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <View style={[styles.categoryBadge, { backgroundColor: theme.primary }]}>
          <Text style={styles.categoryText}>{item.category_name}</Text>
        </View>
        <Text style={[styles.title, { color: theme.text }]} numberOfLines={3}>
          {item.title}
        </Text>
        {item.summery ? (
          <Text style={[styles.summary, { color: theme.textSecondary }]} numberOfLines={2}>
            {item.summery}
          </Text>
        ) : null}
        <Text style={[styles.datetime, { color: theme.textSecondary }]}>
          {formatDateTime(item.datetime)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const formatDateTime = (datetime) => {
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

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#f0f0f0',
  },
  content: {
    padding: 12,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 8,
  },
  categoryText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
    lineHeight: 22,
  },
  summary: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  datetime: {
    fontSize: 12,
  },
});

export default NewsCard;
