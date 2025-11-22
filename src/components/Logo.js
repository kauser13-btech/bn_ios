import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Logo = ({ isDarkMode, size = 'medium' }) => {
  const sizes = {
    small: { container: 110, banglaText: 10, numberText: 22, padding: 6 },
    medium: { container: 180, banglaText: 20, numberText: 42, padding: 8 },
    large: { container: 240, banglaText: 26, numberText: 56, padding: 10 },
  };

  const currentSize = sizes[size] || sizes.medium;

  return (
    <View style={[styles.container, { width: currentSize.container }]}>
      <View style={[styles.leftSection, {
        paddingHorizontal: currentSize.padding * 1.5,
        paddingVertical: currentSize.padding
      }]}>
        <Text style={[styles.banglaText, { fontSize: currentSize.banglaText }]}>
          BANGLA
        </Text>
        <Text style={[styles.newsText, { fontSize: currentSize.banglaText }]}>
          NEWS
        </Text>
      </View>
      <View style={styles.rightSection}>
        <Text
          style={[
            styles.numberText,
            {
              fontSize: currentSize.numberText,
              lineHeight: currentSize.numberText + 2,
              color: isDarkMode ? '#B0B0B0' : '#808080',
            },
          ]}>
          24
        </Text>
        <Text
          style={[
            styles.comText,
            {
              fontSize: currentSize.banglaText * 0.6,
              right: size === 'small' ? -22 : -30,
              color: isDarkMode ? '#B0B0B0' : '#808080',
            },
          ]}>
          .com
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftSection: {
    backgroundColor: '#E41E26',
    justifyContent: 'center',
    marginRight: 4,
  },
  banglaText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  newsText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  rightSection: {
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  numberText: {
    fontWeight: 'bold',
  },
  comText: {
    fontWeight: 'bold',
    position: 'absolute',
    bottom: -2,
  },
});

export default Logo;
