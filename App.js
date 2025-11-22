import React, { useState, useEffect } from 'react';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar, useColorScheme, View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import 'react-native-gesture-handler';

import HomeScreen from './src/screens/HomeScreen';
import LatestNewsScreen from './src/screens/LatestNewsScreen';
import HighlightScreen from './src/screens/HighlightScreen';
import CategoryNewsScreen from './src/screens/CategoryNewsScreen';
import MostReadScreen from './src/screens/MostReadScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import CategoryDetailScreen from './src/screens/CategoryDetailScreen';
import NewsDetailScreen from './src/screens/NewsDetailScreen';
import Logo from './src/components/Logo';
import { getTheme } from './src/config/theme';
import { getMenuList } from './src/services/api';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function HomeStack({ theme }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.card },
        headerTintColor: theme.text,
      }}>
      <Stack.Screen
        name="HomeList"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NewsDetail"
        component={NewsDetailScreen}
        options={{ title: 'সংবাদ বিস্তারিত' }}
      />
    </Stack.Navigator>
  );
}

function LatestStack({ theme }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.card },
        headerTintColor: theme.text,
      }}>
      <Stack.Screen
        name="LatestList"
        component={LatestNewsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NewsDetail"
        component={NewsDetailScreen}
        options={{ title: 'সংবাদ বিস্তারিত' }}
      />
    </Stack.Navigator>
  );
}

function HighlightStack({ theme }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.card },
        headerTintColor: theme.text,
      }}>
      <Stack.Screen
        name="HighlightList"
        component={HighlightScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NewsDetail"
        component={NewsDetailScreen}
        options={{ title: 'সংবাদ বিস্তারিত' }}
      />
    </Stack.Navigator>
  );
}

function CategoriesStack({ theme }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.card },
        headerTintColor: theme.text,
      }}>
      <Stack.Screen
        name="CategoriesList"
        component={CategoryNewsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NewsDetail"
        component={NewsDetailScreen}
        options={{ title: 'সংবাদ বিস্তারিত' }}
      />
    </Stack.Navigator>
  );
}

function MostReadStack({ theme }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.card },
        headerTintColor: theme.text,
      }}>
      <Stack.Screen
        name="MostReadList"
        component={MostReadScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NewsDetail"
        component={NewsDetailScreen}
        options={{ title: 'সংবাদ বিস্তারিত' }}
      />
    </Stack.Navigator>
  );
}

function CategoryStack({ route, theme }) {
  const { categoryId, categoryTitle } = route.params || {};
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.card },
        headerTintColor: theme.text,
      }}>
      <Stack.Screen
        name="CategoryList"
        component={CategoryDetailScreen}
        initialParams={{ categoryId, categoryTitle }}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NewsDetail"
        component={NewsDetailScreen}
        options={{ title: 'সংবাদ বিস্তারিত' }}
      />
    </Stack.Navigator>
  );
}

function BottomTabs({ isDarkMode }) {
  const theme = getTheme(isDarkMode);

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: theme.tabBarActive,
        tabBarInactiveTintColor: theme.tabBarInactive,
        tabBarStyle: {
          backgroundColor: theme.card,
          borderTopColor: theme.border,
        },
        headerStyle: {
          backgroundColor: theme.card,
        },
        headerTintColor: theme.text,
        tabBarLabelStyle: {
          fontSize: 11,
        },
      }}>
      <Tab.Screen
        name="TopNews"
        options={{
          tabBarLabel: 'শীর্ষ',
          headerTitle: 'শীর্ষ সংবাদ',
          tabBarIcon: ({ color, size }) => (
            <Icon name="star-outline" size={size} color={color} />
          ),
        }}>
        {() => <HomeStack theme={theme} />}
      </Tab.Screen>
      <Tab.Screen
        name="Latest"
        options={{
          tabBarLabel: 'সর্বশেষ',
          headerTitle: 'সর্বশেষ সংবাদ',
          tabBarIcon: ({ color, size }) => (
            <Icon name="time-outline" size={size} color={color} />
          ),
        }}>
        {() => <LatestStack theme={theme} />}
      </Tab.Screen>
      <Tab.Screen
        name="Highlight"
        options={{
          tabBarLabel: 'বিশেষ',
          headerTitle: 'বিশেষ সংবাদ',
          tabBarIcon: ({ color, size }) => (
            <Icon name="flash-outline" size={size} color={color} />
          ),
        }}>
        {() => <HighlightStack theme={theme} />}
      </Tab.Screen>
      <Tab.Screen
        name="Categories"
        options={{
          tabBarLabel: 'বিভাগ',
          headerTitle: 'সব বিভাগ',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcon name="format-list-bulleted" size={size} color={color} />
          ),
        }}>
        {() => <CategoriesStack theme={theme} />}
      </Tab.Screen>
      <Tab.Screen
        name="MostRead"
        options={{
          tabBarLabel: 'জনপ্রিয়',
          headerTitle: 'সর্বাধিক পঠিত',
          tabBarIcon: ({ color, size }) => (
            <Icon name="trending-up-outline" size={size} color={color} />
          ),
        }}>
        {() => <MostReadStack theme={theme} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const theme = getTheme(isDarkMode);
  const [menuItems, setMenuItems] = useState([]);
  const [menuLoading, setMenuLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      const result = await getMenuList();
      if (result.success) {
        setMenuItems(result.data);
      }
      setMenuLoading(false);
    };
    fetchMenu();
  }, []);

  const navTheme = {
    ...(isDarkMode ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDarkMode ? DarkTheme.colors : DefaultTheme.colors),
      primary: theme.primary,
      background: theme.background,
      card: theme.card,
      text: theme.text,
      border: theme.border,
    },
  };

  if (menuLoading) {
    return (
      <SafeAreaProvider>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.background }}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navTheme}>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <Drawer.Navigator
          screenOptions={{
            drawerActiveTintColor: theme.drawerActive,
            drawerInactiveTintColor: theme.drawerInactive,
            drawerStyle: {
              backgroundColor: theme.background,
            },
            headerStyle: {
              backgroundColor: theme.card,
            },
            headerTintColor: theme.text,
          }}>
          <Drawer.Screen
            name="MainTabs"
            options={{
              drawerLabel: 'প্রধান',
              headerTitle: () => (
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', marginRight: 50 }}>
                  <Logo isDarkMode={isDarkMode} size="small" />
                </View>
              ),
              headerTitleAlign: 'center',
              drawerIcon: ({ color, size }) => (
                <Icon name="home-outline" size={size} color={color} />
              ),
            }}>
            {props => <BottomTabs {...props} isDarkMode={isDarkMode} />}
          </Drawer.Screen>
          {menuItems.map((item) => (
            <Drawer.Screen
              key={item.id}
              name={`Category_${item.id}`}
              initialParams={{ categoryId: item.id, categoryTitle: item.title }}
              options={{
                drawerLabel: item.title,
                headerTitle: item.title,
                drawerIcon: ({ color, size }) => (
                  <MaterialIcon name="newspaper-variant-outline" size={size} color={color} />
                ),
              }}>
              {(props) => <CategoryStack {...props} theme={theme} />}
            </Drawer.Screen>
          ))}
          <Drawer.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              drawerLabel: 'সেটিংস',
              headerTitle: 'সেটিংস',
              drawerIcon: ({ color, size }) => (
                <Icon name="settings-outline" size={size} color={color} />
              ),
            }}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
