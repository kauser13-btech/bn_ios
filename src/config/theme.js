export const Colors = {
  light: {
    primary: '#E41E26', // Red from Bangla News 24 logo
    secondary: '#808080', // Gray from logo
    background: '#FFFFFF',
    card: '#F8F8F8',
    text: '#000000',
    textSecondary: '#666666',
    border: '#E0E0E0',
    tabBarActive: '#E41E26',
    tabBarInactive: '#808080',
    drawerActive: '#E41E26',
    drawerInactive: '#808080',
  },
  dark: {
    primary: '#E41E26', // Red from Bangla News 24 logo
    secondary: '#B0B0B0', // Lighter gray for dark mode
    background: '#121212',
    card: '#1E1E1E',
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    border: '#2C2C2C',
    tabBarActive: '#E41E26',
    tabBarInactive: '#B0B0B0',
    drawerActive: '#E41E26',
    drawerInactive: '#B0B0B0',
  },
};

export const getTheme = (isDarkMode) => {
  return isDarkMode ? Colors.dark : Colors.light;
};
