/**
 * Services Screen Component
 * Displays music and entertainment services with category filtering
 */

import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {
  colors,
  typography,
  wp,
  hp,
  fontSize,
  borderRadius,
  spacing,
  Setting3,
} from '../../../theme';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import Card from '../../../components/ui/Card';
import { ServiceCardSkeleton } from '../../../components/ui/ServiceCard';
import ConfigurableBottomSheet, {
  BOTTOM_SHEET_TYPES,
  FILTER_SCENARIOS,
} from '../../../components/ui/ConfigurableBottomSheet';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import { useTranslation } from '../../../hooks/useTranslation';
import Button, { BUTTON_VARIANTS } from '../../../components/ui/Button';
import { useAuth } from '../../../context/AuthContext';
import { useGetAllServicesQuery } from '../../../features/customer/customerApi';

const CATEGORY_TABS = ['All Services', 'Artists', 'Band', 'DJ', 'Agency'];

const ServicesScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const userType = user?.role || 'customer';
  const [favorites, setFavorites] = useState({});
  const [selectedLocation, setSelectedLocation] = useState('');
  const bottomSheetRef = React.useRef(null);
  const {
    data: servicesResponse,
    isLoading,
    isFetching,
    error,
  } = useGetAllServicesQuery({}, { skip: false });

  const normalizeImageSource = (image, fallback) => {
    if (!image) return fallback;
    if (typeof image === 'string') return { uri: image };
    return image;
  };

  const services = useMemo(() => {
    return (servicesResponse?.data || []).map(service => ({
      id: String(service.id),
      name:
        service.title ||
        service.serviceName ||
        service.name ||
        'Untitled service',
      category:
        service.category_relation?.name ||
        service.category_name ||
        service.category ||
        'Service',
      image: normalizeImageSource(
        service.image ||
          service.attachments?.[0]?.attachment_url ||
          service.attachments?.[0]?.url,
        require('../../../assets/login-bg.png'),
      ),
    }));
  }, [servicesResponse]);

  const groupedServices = useMemo(() => {
    const grouped = {
      Artists: [],
      Band: [],
      DJ: [],
      Agency: [],
    };

    services.forEach(service => {
      const categoryName = String(service.category || '');
      if (/artist/i.test(categoryName)) grouped.Artists.push(service);
      else if (/band/i.test(categoryName)) grouped.Band.push(service);
      else if (/dj/i.test(categoryName)) grouped.DJ.push(service);
      else if (/agency|company/i.test(categoryName))
        grouped.Agency.push(service);
    });

    return grouped;
  }, [services]);

  const handleServicePress = item => {
    navigation.navigate('ServiceDetail', { serviceId: item.id, service: item });
  };

  const handleFavoritePress = (itemId, isFavorite) => {
    setFavorites(prev => ({ ...prev, [itemId]: isFavorite }));
  };

  const handleCategoryPress = category => {
    navigation.navigate('ServicesFilter', { category });
  };

  const handleViewAllPress = category => {
    navigation.navigate('ServicesFilter', { category });
  };

  const handleFilterPress = () => {
    bottomSheetRef.current?.present();
  };

  const handleFilterApply = ({ location }) => {
    setSelectedLocation(location);
    bottomSheetRef.current?.dismiss();
  };

  const SettingsButton = () => (
    <Button
      variant={BUTTON_VARIANTS.ICON}
      icon={Setting3}
      iconSize={24}
      iconColor={colors.secondary}
      onPress={handleFilterPress}
      style={styles.settingsBtn}
    />
  );

  const renderCategoryTab = category => (
    <TouchableOpacity
      key={category}
      style={styles.categoryTab}
      onPress={() => handleCategoryPress(category)}
    >
      <Text style={styles.categoryTabText}>{category}</Text>
    </TouchableOpacity>
  );

  const renderServiceItem = ({ item }) => (
    <Card
      image={item.image}
      title={item.name}
      subtitle={item.category}
      onPress={() => handleServicePress(item)}
      isFavorite={favorites[item.id]}
      onFavoritePress={isFavorite => handleFavoritePress(item.id, isFavorite)}
      width={161}
      height={215}
      userType={userType}
    />
  );

  const renderCategorySection = (category, title) => {
    const categoryServices = groupedServices[category];
    if (!categoryServices || categoryServices.length === 0) return null;

    return (
      <View key={category} style={styles.categorySection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{title}</Text>
          <Button
            variant={BUTTON_VARIANTS.LINK}
            title={t('home.viewAll')}
            onPress={() => handleViewAllPress(title)}
            style={styles.viewAllBtn}
            underline="none"
          />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScroll}
        >
          {categoryServices.map(service => (
            <View key={service.id} style={styles.serviceItem}>
              {renderServiceItem({ item: service })}
            </View>
          ))}
        </ScrollView>
      </View>
    );
  };

  const renderSkeletonSection = title => (
    <View key={title} style={styles.categorySection}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionTitleSkeleton} />
        <View style={styles.viewAllSkeleton} />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalScroll}
      >
        <ServiceCardSkeleton />
        <ServiceCardSkeleton />
        <ServiceCardSkeleton />
      </ScrollView>
    </View>
  );

  return (
    <View style={styles.container}>
      <UnifiedHeader
        title={t('navigation.services')}
        showBackButton={false}
        backgroundColor={colors.bgCream}
        style={styles.header}
        rightComponent={<SettingsButton />}
      />

      <AutoScrollView style={styles.scrollView}>
        <View style={styles.categoryTabsContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryTabsList}
          >
            {CATEGORY_TABS.map(category => renderCategoryTab(category))}
          </ScrollView>
        </View>

        {isLoading || isFetching ? (
          <View style={styles.allServicesContainer}>
            {renderSkeletonSection('Artists')}
            {renderSkeletonSection('Band')}
            {renderSkeletonSection('DJ')}
            {renderSkeletonSection('Agency')}
          </View>
        ) : error ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateTitle}>
              {t('errorState.services')}
            </Text>
            <Text style={styles.emptyStateText}>
              Please try again in a moment.
            </Text>
          </View>
        ) : (
          <View style={styles.allServicesContainer}>
            {renderCategorySection('Artists', 'Artists')}
            {renderCategorySection('Band', 'Band')}
            {renderCategorySection('DJ', 'DJ')}
            {renderCategorySection('Agency', 'Agency')}
          </View>
        )}
      </AutoScrollView>

      <ConfigurableBottomSheet
        ref={bottomSheetRef}
        type={BOTTOM_SHEET_TYPES.FILTER}
        config={{
          scenario: FILTER_SCENARIOS.LOCATION,
          onApply: handleFilterApply,
          initialFilters: { location: selectedLocation },
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },
  header: {},
  scrollView: {
    flex: 1,
  },
  settingsBtn: {
    padding: spacing(8),
  },
  categoryTabsContainer: {
    paddingHorizontal: spacing(24),
    marginBottom: spacing(24),
  },
  categoryTabsList: {
    gap: spacing(10),
  },
  categoryTab: {
    paddingHorizontal: spacing(16),
    paddingVertical: spacing(10),
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius(6),
    minWidth: wp(56),
  },
  categoryTabText: {
    ...typography.caption,
    color: colors.black,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  allServicesContainer: {
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(24),
  },
  categorySection: {
    marginBottom: spacing(32),
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing(16),
  },
  sectionTitle: {
    ...typography.sectionTitle,
    color: colors.black,
  },
  viewAllBtn: {
    paddingHorizontal: spacing(4),
  },
  horizontalScroll: {
    gap: spacing(16),
  },
  serviceItem: {},
  sectionTitleSkeleton: {
    width: wp(110),
    height: hp(18),
    borderRadius: borderRadius(8),
    backgroundColor: 'rgba(197, 178, 147, 0.45)',
  },
  viewAllSkeleton: {
    width: wp(58),
    height: hp(14),
    borderRadius: borderRadius(8),
    backgroundColor: 'rgba(197, 178, 147, 0.35)',
  },
  emptyState: {
    paddingHorizontal: spacing(24),
    paddingTop: spacing(20),
  },
  emptyStateTitle: {
    ...typography.h5,
    color: colors.loginBackground,
    marginBottom: spacing(6),
  },
  emptyStateText: {
    ...typography.body,
    color: colors.loginBackground,
    opacity: 0.7,
  },
});

export default ServicesScreen;
