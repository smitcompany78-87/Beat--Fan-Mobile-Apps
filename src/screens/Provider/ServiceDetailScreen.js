/**
 * ProviderServiceDetailScreen
 * Screen for viewing provider service details
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { useNavigation, useRoute } from '@react-navigation/native';
import AutoScrollView from '../../components/ui/AutoScrollView';
import Button from '../../components/ui/Button';
import KebabMenu, { KebabMenuButton } from '../../components/ui/KebabMenu';
import UnifiedHeader from '../../components/layout/UnifiedHeader';
import Toast from '../../components/ui/Toast';
import { colors, typography, wp, hp, PlayCircle, fontSize, spacing, borderRadius } from '../../theme';
import { useTranslation } from '../../hooks/useTranslation';
import {
  useGetServiceByIdQuery,
  useDeleteServiceMutation,
  useToggleServiceStatusMutation,
} from '../../features/provider/servicesApi';
import { secureImageUri } from '../../utils/helpers';

const NA = 'N/A';

const SkeletonBlock = ({ style }) => (
  <View style={[styles.skeletonBlock, style]} />
);

const ServiceDetailSkeleton = ({ t }) => (
  <View style={styles.infoSection}>
    <View style={styles.row}>
      <View style={styles.halfColumn}>
        <Text style={styles.label}>
          {t('provider.serviceDetail.serviceName')}
        </Text>
        <SkeletonBlock style={styles.skeletonValuePrimary} />
      </View>
      <View style={styles.halfColumn}>
        <Text style={styles.label}>{t('provider.serviceDetail.category')}</Text>
        <SkeletonBlock style={styles.skeletonValueSecondary} />
      </View>
    </View>
    <View style={styles.row}>
      <View style={styles.halfColumn}>
        <Text style={styles.label}>{t('provider.serviceDetail.location')}</Text>
        <SkeletonBlock style={styles.skeletonValueTertiary} />
      </View>
      <View style={styles.halfColumn}>
        <Text style={styles.label}>
          {t('provider.serviceDetail.startingPrice')}
        </Text>
        <SkeletonBlock style={styles.skeletonValuePrice} />
      </View>
    </View>
    <View style={styles.bioSection}>
      <Text style={styles.label}>{t('provider.serviceDetail.bio')}</Text>
      <SkeletonBlock style={styles.skeletonBioLine} />
      <SkeletonBlock
        style={[styles.skeletonBioLine, styles.skeletonBioLineShort]}
      />
    </View>
    <View style={styles.servicesSection}>
      <Text style={styles.label}>
        {t('provider.serviceDetail.selectServices')}
      </Text>
      <SkeletonBlock style={styles.skeletonValueTertiary} />
    </View>
  </View>
);

const ImageSkeleton = () => (
  <View style={styles.filesSection}>
    <Text style={styles.label}>
      Attached Files
    </Text>
    <View style={styles.filesRow}>
      <SkeletonBlock style={styles.skeletonFileItem} />
      <SkeletonBlock style={styles.skeletonFileItem} />
    </View>
  </View>
);

const ProviderServiceDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { t } = useTranslation();
  const [menuVisible, setMenuVisible] = useState(false);
  const [menuPosition, setMenuPosition] = useState({});

  const [toastVisible, setToastVisible] = useState(false);
  const [toastType, setToastType] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  // Track text and image loading states for granular skeleton
  const [textLoaded, setTextLoaded] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState({});

  const routeService = route.params?.service;
  const serviceId = routeService?.id;

  const {
    data: serviceResponse,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useGetServiceByIdQuery(serviceId, {
    skip: !serviceId,
  });

  const [deleteService, { isLoading: isDeleting }] = useDeleteServiceMutation();
  const [toggleStatus, { isLoading: isToggling }] = useToggleServiceStatusMutation();

  const apiService = serviceResponse?.data;
  const showSkeleton = (isLoading || isFetching) && !apiService;
  const service = apiService ?? (!showSkeleton ? routeService : null);

  // Set text loaded when API data arrives
  useEffect(() => {
    if (apiService) {
      setTextLoaded(true);
    }
  }, [apiService]);

  const handleEdit = () => {
    navigation.navigate('EditService', { service });
  };

  const handleToggleMenu = buttonPosition => {
    setMenuPosition({
      top: buttonPosition.y + buttonPosition.height,
      right: wp(24),
    });
    setMenuVisible(true);
  };

  const handleCloseMenu = () => {
    setMenuVisible(false);
  };

  const handleDelete = () => {
    setToastType('delete');
    setToastMessage(t('provider.services.deleteConfirm'));
    setToastVisible(true);
    setMenuVisible(false);
  };

  const handleDeactivate = () => {
    setToastType('deactivate');
    setToastMessage(t('provider.services.deactivateConfirm'));
    setToastVisible(true);
    setMenuVisible(false);
  };

  const handleConfirmDelete = async () => {
    if (!serviceId) return;
    try {
      await deleteService(serviceId).unwrap();
      console.log('Service deleted:', serviceId);
      navigation.goBack();
    } catch (err) {
      console.error('Failed to delete service:', err);
    } finally {
      setToastVisible(false);
    }
  };

  const handleConfirmDeactivate = async () => {
    if (!serviceId) return;
    try {
      await toggleStatus({ id: serviceId, status: 'inactive' }).unwrap();
      console.log('Service deactivated:', serviceId);
      navigation.goBack();
    } catch (err) {
      console.error('Failed to deactivate service:', err);
    } finally {
      setToastVisible(false);
    }
  };

  const handleToastClose = () => {
    setToastVisible(false);
  };

  const menuItems = [
    {
      label: t('provider.serviceDetail.delete'),
      onPress: handleDelete,
    },
    {
      label: t('provider.serviceDetail.deactivate'),
      onPress: handleDeactivate,
    },
  ];

  const renderInfoRow = (label, value, isPrice = false) => (
    <View style={styles.infoRow}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, isPrice && styles.priceValue]}>{value}</Text>
    </View>
  );

  if (!serviceId && !showSkeleton) {
    return (
      <View style={styles.container}>
        <UnifiedHeader
          title={t('provider.serviceDetail.title')}
          variant="default"
          showBackButton={true}
          backgroundColor={colors.bgCream}
        />
        <View style={styles.centeredMessage}>
          <Text style={styles.messageText}>
            {t('provider.services.loadError')}
          </Text>
        </View>
      </View>
    );
  }

  if (showSkeleton) {
    return (
      <View style={styles.container}>
        <UnifiedHeader
          title={t('provider.serviceDetail.title')}
          variant="default"
          showBackButton={true}
          backgroundColor={colors.bgCream}
        />
        <AutoScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.contentContainer}
          safeAreaTopBackgroundColor={colors.bgCream}
          safeAreaBottomBackgroundColor={colors.bgCream}
        >
          <ServiceDetailSkeleton t={t} />
          <ImageSkeleton />
        </AutoScrollView>
      </View>
    );
  }

  if (error && !service) {
    return (
      <View style={styles.container}>
        <UnifiedHeader
          title={t('provider.serviceDetail.title')}
          variant="default"
          showBackButton={true}
          backgroundColor={colors.bgCream}
        />
        <View style={styles.centeredMessage}>
          <Text style={styles.errorText}>
            {t('provider.services.loadError')}
          </Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => refetch()}
          >
            <Text style={styles.retryButtonText}>
              {t('provider.services.retry')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (!service) {
    return (
      <View style={styles.container}>
        <UnifiedHeader
          title={t('provider.serviceDetail.title')}
          variant="default"
          showBackButton={true}
          backgroundColor={colors.bgCream}
        />
        <AutoScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.contentContainer}
          safeAreaTopBackgroundColor={colors.bgCream}
          safeAreaBottomBackgroundColor={colors.bgCream}
        >
          <ServiceDetailSkeleton t={t} />
        </AutoScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <UnifiedHeader
        title={t('provider.serviceDetail.title')}
        variant="default"
        showBackButton={true}
        rightComponent={<KebabMenuButton onPress={handleToggleMenu} />}
        backgroundColor={colors.bgCream}
        titleColor={colors.loginBackground}
        showBorder={false}
      />
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        safeAreaTopBackgroundColor={colors.bgCream}
        safeAreaBottomBackgroundColor={colors.bgCream}
      >
        <View style={styles.infoSection}>
          <View style={styles.row}>
            <View style={styles.halfColumn}>
              {renderInfoRow(
                t('provider.serviceDetail.serviceName'),
                service.title || NA,
              )}
            </View>
            <View style={styles.halfColumn}>
              <View style={styles.categoryHeader}>
                <Text style={styles.label}>
                  {t('provider.serviceDetail.category')}
                </Text>
                {service.status === 'active' && (
                  <View style={styles.activeBadge}>
                    <Text style={styles.activeText}>
                      {t('provider.addService.status.active')}
                    </Text>
                  </View>
                )}
              </View>
              <Text style={styles.value}>
                {service.category_relation?.name ||
                  service.category_name ||
                  service.category ||
                  NA}
              </Text>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfColumn}>
              {renderInfoRow(
                t('provider.serviceDetail.location'),
                service.latitude && service.longitude
                  ? `${service.latitude}, ${service.longitude}`
                  : service.location || service.city || NA,
              )}
            </View>
            <View style={styles.halfColumn}>
              {renderInfoRow(
                t('provider.serviceDetail.startingPrice'),
                service.starting_price != null
                  ? `$${service.starting_price}`
                  : NA,
                true,
              )}
            </View>
          </View>

          <View style={styles.bioSection}>
            <Text style={styles.label}>{t('provider.serviceDetail.bio')}</Text>
            <Text style={styles.bioText}>{service.description || NA}</Text>
          </View>

          <View style={styles.servicesSection}>
            <Text style={styles.label}>
              {t('provider.serviceDetail.selectServices')}
            </Text>
            <Text style={styles.value}>
              {service.services?.length ? service.services.join(', ') : NA}
            </Text>
          </View>

          <View style={styles.filesSection}>
            <Text style={styles.label}>
              {t('provider.serviceDetail.attachedFiles')}
            </Text>
            {service.attachments?.length > 0 ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filesRow}
              >
                {service.attachments
                  .filter(att => att.attachment_url)
                  .map((att, index) => {
                    const imageKey = `attachment-${index}`;
                    const isLoaded = imagesLoaded[imageKey];
                    return (
                      <View
                        key={att.id ?? att.attachment_url}
                        style={styles.fileCard}
                      >
                        {!isLoaded && (
                          <View style={[styles.fileImage, styles.skeletonFileItemAbsolute]} />
                        )}
                        <FastImage
                          source={{
                            uri: secureImageUri(att.attachment_url),
                            priority: FastImage.priority.normal,
                          }}
                          style={styles.fileImage}
                          resizeMode="cover"
                          onLoad={() => {
                            setImagesLoaded(prev => ({ ...prev, [imageKey]: true }));
                          }}
                          onError={() => {
                            setImagesLoaded(prev => ({ ...prev, [imageKey]: true }));
                          }}
                        />
                        <View style={styles.fileOverlay} />
                        {att.attachment_type?.startsWith('video') && (
                          <View style={styles.playButtonContainer}>
                            <View style={styles.playButton}>
                              <PlayCircle
                                size={20}
                                color={colors.white}
                                variant="Bold"
                              />
                            </View>
                          </View>
                        )}
                      </View>
                    );
                  })}
              </ScrollView>
            ) : (
              <Text style={styles.noMediaText}>{NA}</Text>
            )}
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </AutoScrollView>

      <View style={styles.bottomContainer}>
        <Button
          title={t('provider.serviceDetail.edit')}
          onPress={handleEdit}
          variant="primary"
          size="large"
          style={styles.editButton}
        />
      </View>

      <KebabMenu
        visible={menuVisible}
        onClose={handleCloseMenu}
        items={menuItems}
        position={menuPosition}
      />

      <Toast
        visible={toastVisible}
        type={toastType}
        message={toastMessage}
        onHidden={handleToastClose}
        onSecondaryButtonPress={handleToastClose}
        onDangerButtonPress={
          toastType === 'delete' ? handleConfirmDelete : handleConfirmDeactivate
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: wp(24),
    paddingBottom: hp(20),
  },
  centeredMessage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(24),
  },
  messageText: {
    ...typography.body,
    color: colors.inputText,
    textAlign: 'center',
  },
  errorText: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
    marginBottom: hp(16),
  },
  retryButton: {
    backgroundColor: colors.inputText,
    borderRadius: 12,
    paddingHorizontal: wp(24),
    paddingVertical: hp(12),
  },
  retryButtonText: {
    ...typography.medium,
    color: colors.bgLight,
  },
  infoSection: {
    marginTop: hp(16),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(20),
  },
  halfColumn: {
    width: '48%',
  },
  infoRow: {
    marginBottom: hp(4),
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hp(4),
  },
  label: {
    ...typography.label,
    color: colors.secondary,
    fontSize: 16,
    marginBottom: hp(4),
  },
  value: {
    ...typography.semibold,
    fontSize: 16,
    color: colors.loginBackground,
  },
  priceValue: {
    color: colors.loginBackground,
  },
  activeBadge: {
    backgroundColor: 'rgba(107, 219, 52, 0.2)',
    paddingHorizontal: wp(8),
    paddingVertical: hp(2),
    borderRadius: 37,
  },
  activeText: {
    ...typography.labelSmall,
    fontSize: 9,
    color: colors.success,
  },
  bioSection: {
    marginBottom: hp(24),
  },
  bioText: {
    ...typography.semibold,
    fontSize: fontSize(16),
    lineHeight: fontSize(20),
    color: colors.loginBackground,
  },
  servicesSection: {
    marginBottom: hp(24),
  },
  filesSection: {
    marginBottom: hp(24),
  },
  noMediaText: {
    ...typography.bodySmall,
    color: colors.inputText,
    marginTop: hp(8),
  },
  filesRow: {
    flexDirection: 'row',
    gap: wp(12),
    marginTop: hp(8),
  },
  fileCard: {
    width: wp(182),
    height: hp(108),
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  fileImage: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.inputBackground,
  },
  fileOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  playButtonContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: wp(29),
    height: wp(29),
    borderRadius: wp(15),
    borderWidth: 0.5,
    borderColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  bottomSpacer: {
    height: hp(100),
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.inputBackground,
    paddingHorizontal: wp(24),
    paddingTop: hp(20),
    paddingBottom: hp(40),
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  editButton: {
    width: '100%',
  },
  skeletonBlock: {
    backgroundColor: 'rgba(197, 178, 147, 0.46)',
    borderRadius: 12,
  },
  skeletonLabel: {
    width: '60%',
    height: hp(14),
    marginBottom: hp(8),
  },
  skeletonLabelWide: {
    width: '40%',
    height: hp(14),
    marginBottom: hp(12),
  },
  skeletonValuePrimary: {
    width: '90%',
    height: hp(18),
  },
  skeletonValueSecondary: {
    width: '70%',
    height: hp(18),
  },
  skeletonValueTertiary: {
    width: '80%',
    height: hp(18),
  },
  skeletonValuePrice: {
    width: '75%',
    height: hp(18),
  },
  skeletonBioLine: {
    width: '100%',
    height: hp(16),
    marginBottom: hp(6),
  },
  skeletonBioLineShort: {
    width: '85%',
  },
  skeletonFileItem: {
    width: wp(182),
    height: hp(108),
    borderRadius: 10,
  },
  skeletonFileItemAbsolute: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(197, 178, 147, 0.46)',
    borderRadius: 10,
  },
});

export default ProviderServiceDetailScreen;
