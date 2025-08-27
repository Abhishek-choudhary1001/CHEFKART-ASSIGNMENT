import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  ScrollView,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import type { MealType } from '../types';

interface Props {
  active: MealType | null;
  onSelect: (cat: MealType | null) => void;
  selectedCounts?: Record<MealType, number>;
}

const CATEGORIES: MealType[] = ['Starter', 'Main Course', 'Dessert', 'Sides'];

export default function Tabs({ active, onSelect, selectedCounts }: Props) {
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 380;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContainer}
    >
      <View style={styles.row}>
        {CATEGORIES.map((cat) => {
          const isActive = active === cat;
          const count = selectedCounts?.[cat] ?? 0;

          return (
            <TouchableOpacity
              key={cat}
              onPress={() => onSelect(isActive ? null : cat)}
              activeOpacity={0.85}
              style={[
                styles.tab,
                isActive ? styles.tabActive : styles.tabInactive,
                { marginRight: 12 },
              ]}
            >
              <Text
                style={{
                  fontSize: isSmallScreen ? 12 : 14,
                  fontWeight: isActive ? '600' : '400',
                  color: isActive ? '#fff' : '#000',
                }}
              >
                {cat}
                {count > 0 && ` (${count})`}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  tabActive: {
    backgroundColor: '#F59E0B', // amber-500
  },
  tabInactive: {
    backgroundColor: '#E5E7EB', // gray-200
  },
});
