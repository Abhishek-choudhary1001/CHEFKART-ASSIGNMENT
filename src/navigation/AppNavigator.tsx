import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  useWindowDimensions,
  Platform,
  ColorSchemeName,
  useColorScheme,
} from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import IngredientScreen from '../screens/IngredientScreen';

export type RootStackParamList = {
  Home: undefined;
  Ingredient: { dishId: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const { width } = useWindowDimensions();
  const colorScheme: ColorSchemeName = useColorScheme();

  const isSmallScreen = width < 380;
  const isTablet = width > 768;

  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: colorScheme === 'dark' ? '#111' : '#fff',
        },
        headerTintColor: colorScheme === 'dark' ? '#fff' : '#000',
        headerTitleStyle: {
          fontSize: isSmallScreen ? 16 : isTablet ? 22 : 20,
          fontWeight: '700',
        },
        contentStyle: {
          paddingHorizontal: isSmallScreen ? 8 : isTablet ? 32 : 16,
          paddingBottom: Platform.OS === 'web' ? 20 : 0,
          backgroundColor: colorScheme === 'dark' ? '#000' : '#f9f9f9',
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Party Menu' }}
      />
      <Stack.Screen
        name="Ingredient"
        component={IngredientScreen}
        options={{ title: 'Ingredients' }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
