/**
 * Search Content Component
 * Search functionality with results grid
 */

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { colors, typography, SearchNormal1 } from '../../../theme';
import {
  spacing,
  hp,
  wp,
  borderRadius,
  fontSize,
} from '../../../utils/responsive';
import Card from '../Card';
import { useTranslation } from '../../../hooks/useTranslation';

const GRID_PADDING = 24;
const CARD_GAP = 16;
const CARD_WIDTH = (wp(100) - GRID_PADDING * 2 - CARD_GAP) / 2;
const CARD_HEIGHT = (CARD_WIDTH * 244) / 183; // Maintain aspect ratio from design

// Mock data for search results
const mockSearchData = [
  {
    id: '1',
    name: 'Elsa Group',
    category: 'Artist',
    image: require('../../../assets/create-account-bg1.png'),
  },
  {
    id: '2',
    name: 'Elsa Group',
    category: 'Artist',
    image: require('../../../assets/login-bg.png'),
  },
  {
    id: '3',
    name: 'Elsa Group',
    category: 'Artist',
    image: require('../../../assets/create-account-bg1.png'),
  },
  {
    id: '4',
    name: 'Elsa Group',
    category: 'Artist',
    image: require('../../../assets/login-bg.png'),
  },
  {
    id: '5',
    name: 'Elsa Group',
    category: 'Artist',
    image: require('../../../assets/create-account-bg1.png'),
  },
  {
    id: '6',
    name: 'Elsa Group',
    category: 'Artist',
    image: require('../../../assets/login-bg.png'),
  },
];

const SearchContent = ({ onSelectItem, onClose, favorites = {} }) => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [localFavorites, setLocalFavorites] = useState(favorites);

  const handleFavoritePress = (itemId, isFavorite) => {
    setLocalFavorites(prev => ({ ...prev, [itemId]: isFavorite }));
  };

  const handleCardPress = useCallback(
    item => {
      onSelectItem?.(item);
    },
    [onSelectItem],
  );

  const renderItem = useCallback(
    ({ item }) => (
      <Card
        image={item.image}
        title={item.name}
        subtitle={item.category}
        onPress={() => handleCardPress(item)}
        isFavorite={localFavorites[item.id]}
        onFavoritePress={isFavorite => handleFavoritePress(item.id, isFavorite)}
        width={CARD_WIDTH}
        height={CARD_HEIGHT}
      />
    ),
    [localFavorites, handleCardPress],
  );

  return (
    <View style={styles.container}>
      {/* Header with close button */}
      <View style={styles.header}>
        <View style={styles.closeButton} />
      </View>

      {/* Search Input */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder={t('placeholders.searchEvent')}
            placeholderTextColor={colors.white}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
            autoFocus
          />
          <SearchNormal1
            size={16}
            color={colors.white}
            variant="Linear"
            style={styles.searchIcon}
          />
        </View>
      </View>

      {/* Results Grid */}
      <FlatList
        data={mockSearchData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.gridContainer}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing(24),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing(8),
  },
  closeButton: {
    width: 32,
    justifyContent: 'center',
  },
  closeButtonText: {
    // No longer needed, but keeping for reference
    // ...typography.body,
    // color: colors.black,
  },
  searchContainer: {
    marginBottom: spacing(24),
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(10),
    paddingHorizontal: spacing(16),
    paddingVertical: spacing(15),
    height: hp(44),
    borderWidth: 1,
    borderColor: colors.bgCream,
  },
  searchIcon: {
    marginLeft: spacing(10),
  },
  searchInput: {
    flex: 1,
    ...typography.caption,
    color: colors.white,
    letterSpacing: 0.2,
    padding: 0,
    margin: 0,
  },
  gridContainer: {
    paddingHorizontal: spacing(24),
    paddingBottom: hp(100),
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: spacing(16),
  },
});

export default SearchContent;
