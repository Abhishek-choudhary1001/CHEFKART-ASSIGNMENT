import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/AppNavigator';
import dishes from '../data/dishes.json';
import type { Dish } from '../types';

type R = RouteProp<RootStackParamList, 'Ingredient'>;

export default function IngredientScreen() {
  const route = useRoute<R>();
  const { width } = useWindowDimensions();

  const isSmallScreen = width < 380;
  const isTablet = width > 768;

  const dish = (dishes as Dish[]).find((d) => d.id === route.params.dishId);

  if (!dish) {
    return (
      <SafeAreaView style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>Dish not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingHorizontal: isTablet ? 48 : 16 },
        ]}
      >
        <View
          style={[
            styles.mainRow,
            { flexDirection: isTablet ? 'row' : 'column' },
          ]}
        >
          {/* Left Side - Dish Details */}
          <View style={[styles.details, { paddingRight: isTablet ? 24 : 0 }]}>
            <Text
              style={[
                styles.dishName,
                { fontSize: isSmallScreen ? 20 : 24 },
              ]}
            >
              {dish.name}
            </Text>
            <Text
              style={[
                styles.dishDescription,
                { fontSize: isSmallScreen ? 12 : 14 },
              ]}
            >
              {dish.description}
            </Text>

            {/* Ingredients Header */}
            <Text
              style={[
                styles.ingredientsHeader,
                { fontSize: isSmallScreen ? 16 : 18 },
              ]}
            >
              Ingredients
            </Text>

            {/* Ingredients List */}
            <FlatList
              data={dish.ingredients || []}
              keyExtractor={(_, i) => i.toString()}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <Text
                  style={[
                    styles.ingredientItem,
                    { fontSize: isSmallScreen ? 13 : 15 },
                  ]}
                >
                  • {item}
                </Text>
              )}
            />
          </View>

          {/* Right Side - Image */}
          {dish.image ? (
            <Image
              source={{ uri: dish.image }}
              style={[
                styles.dishImage,
                {
                  width: isTablet ? 260 : '100%',
                  height: isTablet ? 220 : 200,
                  marginLeft: isTablet ? 16 : 0,
                  marginTop: isTablet ? 0 : 16,
                },
              ]}
              resizeMode="cover"
            />
          ) : (
            <View
              style={[
                styles.imagePlaceholder,
                {
                  width: isTablet ? 260 : '100%',
                  height: isTablet ? 220 : 200,
                  marginLeft: isTablet ? 16 : 0,
                  marginTop: isTablet ? 0 : 16,
                },
              ]}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  notFoundText: { fontSize: 18, color: '#6B7280' }, // gray-600
  scrollContent: { paddingVertical: 20 },
  mainRow: { alignItems: 'flex-start', justifyContent: 'space-between' },
  details: { flex: 1 },
  dishName: { fontWeight: '600' },
  dishDescription: { color: '#4B5563', marginTop: 8 }, // gray-600
  ingredientsHeader: { fontWeight: '500', marginTop: 16 },
  ingredientItem: { color: '#374151', marginTop: 8 }, // gray-700
  dishImage: { borderRadius: 12 },
  imagePlaceholder: { borderRadius: 12, backgroundColor: '#f3f3f3' },
});
