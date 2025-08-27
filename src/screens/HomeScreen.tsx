import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  TextInput,
  FlatList,
  Text,
  TouchableOpacity,
  Modal,
  Image,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import Tabs from '../components/tabs';
import DishCard from '../components/DishCard';
import dishesJson from '../data/dishes.json';
import type { Dish, MealType, DishType } from '../types';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

export default function HomeScreen(): React.ReactElement {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { width, height } = useWindowDimensions();

  const isSmallScreen = width < 380;
  const isTablet = width > 768;

  const [searchText, setSearchText] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<MealType | null>(null);
  const [dishType, setDishType] = useState<DishType | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [readMoreDish, setReadMoreDish] = useState<Dish | null>(null);

  const dishes = dishesJson as Dish[];

  // ✅ Normalize helper
  const normalize = (val: string) => val.trim().toLowerCase();

  // ✅ Filter dishes by category, type, and search
  const filtered: Dish[] = dishes.filter((d) => {
    const mealTypeMatch =
      !activeCategory ||
      normalize(d.mealType) === normalize(activeCategory);

    const dishTypeMatch = !dishType || d.type.toUpperCase() === dishType;

    const nameMatch = normalize(d.name).includes(normalize(searchText));

    return mealTypeMatch && dishTypeMatch && nameMatch;
  });

  // ✅ Toggle dish selection
  const toggleSelect = (id: number) =>
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  // ✅ Count selected dishes per category dynamically
  const selectedCounts: Record<MealType, number> = {
    Starter: selectedIds.filter((id) => normalize(dishes.find((d) => d.id === id)?.mealType || '') === 'starter').length,
    'Main Course': selectedIds.filter((id) => normalize(dishes.find((d) => d.id === id)?.mealType || '') === 'main course').length,
    Dessert: selectedIds.filter((id) => normalize(dishes.find((d) => d.id === id)?.mealType || '') === 'dessert').length,
    Sides: selectedIds.filter((id) => normalize(dishes.find((d) => d.id === id)?.mealType || '') === 'sides').length,
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Search + Filters */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search dish for your party..."
          value={searchText}
          onChangeText={setSearchText}
          style={[
            styles.searchInput,
            {
              height: isSmallScreen ? 42 : 48,
              fontSize: isSmallScreen ? 13 : 15,
            },
          ]}
        />

        <Tabs
          active={activeCategory}
          onSelect={(cat) => setActiveCategory(cat as MealType | null)}
          selectedCounts={selectedCounts}
        />

        {/* Veg / Non-Veg Toggle */}
        <View style={styles.filterRow}>
          <Text style={[styles.filterLabel, { fontSize: isSmallScreen ? 12 : 14 }]}>
            Main Courses Selected ({selectedCounts['Main Course']})
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              onPress={() => setDishType(dishType === 'VEG' ? null : 'VEG')}
              style={[
                styles.toggleButton,
                { marginRight: 8 },
                dishType === 'VEG' ? styles.vegActive : styles.inactiveToggle,
              ]}
            >
              <Text style={dishType === 'VEG' ? styles.textWhite : styles.textBlack}>Veg</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setDishType(dishType === 'NON_VEG' ? null : 'NON_VEG')}
              style={[
                styles.toggleButton,
                dishType === 'NON_VEG' ? styles.nonVegActive : styles.inactiveToggle,
              ]}
            >
              <Text style={dishType === 'NON_VEG' ? styles.textWhite : styles.textBlack}>Non-Veg</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Dish List */}
      <FlatList<Dish>
        data={filtered}
        keyExtractor={(i) => i.id.toString()}
        numColumns={isTablet ? 2 : 1}
        columnWrapperStyle={isTablet ? { justifyContent: 'space-between' } : undefined}
        contentContainerStyle={{
          paddingHorizontal: isTablet ? 48 : 16,
          paddingBottom: 120,
        }}
        renderItem={({ item }) => (
          <View style={{ flex: isTablet ? 0.48 : 1 }}>
            <DishCard
              dish={item}
              onPress={() => navigation.navigate('Ingredient', { dishId: item.id })}
              onToggleSelect={() => toggleSelect(item.id)}
              isSelected={selectedIds.includes(item.id)}
              onOpenReadMore={() => setReadMoreDish(item)}
            />
          </View>
        )}
      />

      {/* Bottom Bar */}
      <View
        style={[
          styles.bottomBar,
          {
            height: isSmallScreen ? 64 : 74,
            paddingHorizontal: isTablet ? 48 : 16,
          },
        ]}
      >
        <View style={styles.bottomRow}>
          <Text style={[styles.bottomText, { fontSize: isSmallScreen ? 14 : 16 }]}>
            Total Dish Selected {selectedIds.length}
          </Text>
          <TouchableOpacity
            style={styles.continueButton}
            onPress={() => {
              /* Continue Action */
            }}
          >
            <Text style={styles.textWhite}>Continue</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Read More Modal */}
      <Modal visible={!!readMoreDish} animationType="slide" transparent>
        <View style={styles.modalWrapper}>
          <View style={[styles.modalContent, { minHeight: height * 0.6 }]}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{readMoreDish?.name}</Text>
              <TouchableOpacity onPress={() => setReadMoreDish(null)}>
                <Text style={styles.modalCloseText}>Close</Text>
              </TouchableOpacity>
            </View>

            {/* Dish Image */}
            {readMoreDish?.image && (
              <Image
                source={{ uri: readMoreDish.image }}
                style={{
                  width: '100%',
                  height: isSmallScreen ? 130 : 160,
                  borderRadius: 12,
                  marginTop: 12,
                }}
                resizeMode="cover"
              />
            )}

            {/* Description */}
            <Text style={styles.modalDescription}>{readMoreDish?.description}</Text>

            {/* Ingredients */}
            <View style={{ marginTop: 16 }}>
              <Text style={styles.ingredientsTitle}>Ingredients</Text>
              {(readMoreDish?.ingredients || []).map((ing: string, idx: number) => (
                <Text key={idx} style={styles.ingredientItem}>
                  • {ing}
                </Text>
              ))}
            </View>

            {/* Actions */}
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.addButton}>
                <Text style={styles.textWhite}>Add</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setReadMoreDish(null)}
                style={styles.closeButton}
              >
                <Text>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  searchContainer: { paddingHorizontal: 16, paddingTop: 12 },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  filterLabel: { color: '#374151' },
  toggleButton: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  vegActive: { backgroundColor: '#10B981' }, // emerald-500
  nonVegActive: { backgroundColor: '#EF4444' }, // red-500
  inactiveToggle: { backgroundColor: '#E5E7EB' },
  textWhite: { color: '#fff', fontSize: 14 },
  textBlack: { color: '#000', fontSize: 14 },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingVertical: 12,
  },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bottomText: { fontWeight: '500' },
  continueButton: {
    backgroundColor: '#000',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
  },
  modalWrapper: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.3)' },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTitle: { fontSize: 18, fontWeight: '600' },
  modalCloseText: { color: '#6B7280' },
  modalDescription: { fontSize: 14, color: '#374151', marginTop: 12 },
  ingredientsTitle: { fontSize: 14, fontWeight: '500' },
  ingredientItem: { fontSize: 14, color: '#374151', marginTop: 4 },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 24 },
  addButton: { backgroundColor: '#F59E0B', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 999, marginRight: 12 },
  closeButton: { borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 999 },
});
