import React, { useEffect, useRef, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Animated,
  Easing,
  StyleSheet,
} from 'react-native';
import type { Dish } from '../types';

interface Props {
  dish: Dish;
  onPress: () => void;
  onToggleSelect: () => void;
  isSelected: boolean;
  onOpenReadMore?: () => void;
}

const DishCard = ({
  dish,
  onPress,
  onToggleSelect,
  isSelected,
  onOpenReadMore,
}: Props) => {
  const scale = useRef(new Animated.Value(1)).current;

  // Animate on selection toggle
  useEffect(() => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.92,
        duration: 110,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 220,
        easing: Easing.bounce,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isSelected, scale]);

  // Handle icon with fallback
  const iconSource = useMemo(() => {
    try {
      return dish.type === 'VEG'
        ? require('../../assets/veg.png')
        : require('../../assets/nonveg.png');
    } catch (error) {
      console.warn('Missing icon for dish type:', dish.type);
      return null; // Or return a default placeholder icon
    }
  }, [dish.type]);

  const handlePress = onOpenReadMore || onPress;

  return (
    <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
      <View style={styles.row}>
        {/* Left Section */}
        <View style={styles.leftSection}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={handlePress}
            accessible
            accessibilityLabel={`Open details for ${dish.name}`}
          >
            <View style={styles.nameRow}>
              {iconSource && <Image source={iconSource} style={styles.icon} />}
              <Text style={styles.nameText}>{dish.name}</Text>
            </View>
            <Text style={styles.description} numberOfLines={2}>
              {dish.description}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onPress}
            style={styles.ingredientBtn}
            accessible
            accessibilityLabel={`View ingredients for ${dish.name}`}
          >
            <Text style={styles.ingredientText}>Ingredient</Text>
          </TouchableOpacity>
        </View>

        {/* Right Section */}
        <View style={styles.rightSection}>
          {dish.image ? (
            <Image
              source={{ uri: dish.image }}
              style={styles.dishImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.placeholder} />
          )}

          <View style={styles.addBtnWrapper}>
            <TouchableOpacity
              onPress={onToggleSelect}
              style={[
                styles.addBtn,
                isSelected ? styles.removeBtn : styles.addBtnBg,
              ]}
              accessible
              accessibilityLabel={
                isSelected ? `Remove ${dish.name}` : `Add ${dish.name}`
              }
            >
              <Text style={styles.addBtnText}>
                {isSelected ? 'Remove' : 'Add +'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Animated.View>
  );
};

export default React.memo(DishCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftSection: {
    flex: 1,
    paddingRight: 8,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 16,
    height: 16,
    marginRight: 6,
  },
  nameText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  description: {
    fontSize: 14,
    color: '#4B5563',
    marginTop: 6,
  },
  ingredientBtn: {
    marginTop: 8,
  },
  ingredientText: {
    color: '#D97706',
    fontWeight: '500',
    fontSize: 14,
  },
  rightSection: {
    alignItems: 'flex-end',
    position: 'relative',
  },
  dishImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  placeholder: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#E5E7EB',
  },
  addBtnWrapper: {
    position: 'absolute',
    bottom: -8,
    right: -8,
  },
  addBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  addBtnBg: {
    backgroundColor: '#10B981', // emerald
  },
  removeBtn: {
    backgroundColor: '#EF4444', // red
  },
  addBtnText: {
    color: '#fff',
    fontSize: 12,
  },
});
