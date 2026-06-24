import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { colors, typography, spacing, borderRadius, ArrowDown2, GalleryAdd, TickCircle } from '../../../theme';
import { wp, hp } from '../../../utils/responsive';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import Button from '../../../components/ui/Button';
import { useTranslation } from '../../../hooks/useTranslation';
import {
  useUpdateServiceMutation,
  useGetServiceByIdQuery,
  useGetServiceCategoriesQuery,
} from '../../../features/provider/servicesApi';
import { secureImageUri } from '../../../utils/helpers';

// ──────────────────────────────────────────────
// Skeleton Block (consistent with app pattern)
// ──────────────────────────────────────────────
const SkeletonBlock = ({ style }) => (
  <View style={[styles.skeletonBlock, style]} />
);

// ──────────────────────────────────────────────
// EditServiceScreen Skeleton
// ──────────────────────────────────────────────
const EditServiceScreenSkeleton = () => (
  <ScrollView style={styles.scrollView}>
    {/* Status Dropdown Skeleton */}
    <View style={styles.fieldContainer}>
      <SkeletonBlock style={styles.skeletonDropdown} />
    </View>

    {/* Service Name Skeleton */}
    <View style={styles.fieldContainer}>
      <SkeletonBlock style={styles.skeletonInput} />
    </View>

    {/* Category Dropdown Skeleton */}
    <View style={styles.fieldContainer}>
      <SkeletonBlock style={styles.skeletonDropdown} />
    </View>

    {/* Location Skeleton */}
    <View style={styles.fieldContainer}>
      <SkeletonBlock style={styles.skeletonInput} />
    </View>

    {/* Starting Price Skeleton */}
    <View style={styles.fieldContainer}>
      <SkeletonBlock style={styles.skeletonInput} />
    </View>

    {/* Description Skeleton */}
    <View style={styles.fieldContainer}>
      <SkeletonBlock style={styles.skeletonTextArea} />
    </View>

    {/* Select Services Skeleton */}
    <View style={styles.fieldContainer}>
      <SkeletonBlock style={styles.skeletonDropdown} />
    </View>

    {/* Media Section Skeleton */}
    <View style={styles.mediaContainer}>
      <View style={styles.mediaHeader}>
        <SkeletonBlock style={styles.skeletonMediaTitle} />
        <SkeletonBlock style={styles.skeletonUploadText} />
      </View>
      <View style={styles.mediaList}>
        <SkeletonBlock style={styles.skeletonMediaItem} />
        <SkeletonBlock style={styles.skeletonMediaItem} />
      </View>
    </View>

    {/* Save Button Skeleton */}
    <View style={styles.fieldContainer}>
      <SkeletonBlock style={styles.skeletonButton} />
    </View>

    <View style={styles.bottomSpacing} />
  </ScrollView>
);

const EditServiceScreen = ({ navigation, route }) => {
  const { t } = useTranslation();
  const { service: routeService } = route.params || {};
  const serviceId = routeService?.id;

  const [updateService, { isLoading }] = useUpdateServiceMutation();
  const { data: serviceResponse, isFetching } = useGetServiceByIdQuery(serviceId, {
    skip: !serviceId,
  });
  const { data: categoriesResponse } = useGetServiceCategoriesQuery();

  const service = serviceResponse?.data ?? routeService;

  // Show skeleton while fetching data from API
  const showSkeleton = isFetching;

  console.log('EditServiceScreen - isFetching:', isFetching, 'showSkeleton:', showSkeleton, 'routeService:', !!routeService);

  const [formData, setFormData] = useState({
    status: 'active',
    serviceName: '',
    categoryId: '',
    categoryLabel: '',
    location: '',
    startingPrice: '',
    shortDescription: '',
    media: [],
  });

  useEffect(() => {
    if (!service) return;
    setFormData({
      status: (service.status || 'active').toLowerCase(),
      serviceName: service.title || '',
      categoryId: String(
        service.category_id ?? service.category_relation?.id ?? '',
      ),
      categoryLabel:
        service.category_relation?.name ??
        service.category_name ??
        service.category ??
        '',
      location:
        service.latitude && service.longitude
          ? `${service.latitude}, ${service.longitude}`
          : service.location || '',
      startingPrice:
        service.starting_price != null ? String(service.starting_price) : '',
      shortDescription: service.description || '',
      media: (service.attachments || [])
        .filter(att => att?.attachment_url)
        .map(att => ({
          id: String(att.id ?? att.attachment_url),
          uri: secureImageUri(att.attachment_url),
        })),
    });
  }, [service]);

  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleSave = async () => {
    if (!serviceId) {
      console.error('No service ID provided');
      return;
    }

    try {
      // Parse location string into latitude and longitude
      const [latitude, longitude] = formData.location.split(',').map(s => s.trim());

      const serviceData = {
        provider_service_id: String(serviceId),
        title: formData.serviceName,
        category_id: formData.categoryId,
        latitude: latitude || '',
        longitude: longitude || '',
        starting_price: String(parseFloat(formData.startingPrice) || 0),
        description: formData.shortDescription,
        status: formData.status,
        services: service?.services || [''], // Required array field
      };

      await updateService(serviceData).unwrap();
      console.log('Service updated successfully');
      navigation.goBack();
    } catch (err) {
      console.error('Failed to update service:', err);
      // TODO: Show error toast
    }
  };

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const statusOptions = [
    { value: 'active', label: t('provider.addService.status.active') },
    { value: 'inactive', label: t('provider.addService.status.inactive') },
  ];
  const categoryOptions = (categoriesResponse?.data || []).map(cat => ({
    id: String(cat.id),
    label: cat.name,
  }));
  const selectedStatusLabel =
    statusOptions.find(s => s.value === formData.status)?.label ||
    t('provider.addService.status.active');

  return (
    <View style={styles.container}>
      <UnifiedHeader
        title={t('provider.addService.editTitle')}
        variant="default"
        showBackButton={true}
        onBackPress={handleBackPress}
        backgroundColor={colors.bgCream}
      />

      {showSkeleton ? (
        <EditServiceScreenSkeleton t={t} />
      ) : (
        <ScrollView style={styles.scrollView}>
        {/* Status Dropdown */}
        <View style={styles.fieldContainer}>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowStatusDropdown(!showStatusDropdown)}
          >
            <Text style={styles.dropdownText}>{selectedStatusLabel}</Text>
            <ArrowDown2 size={20} color={colors.inputText} variant="Bold" />
          </TouchableOpacity>
          {showStatusDropdown && (
            <View style={styles.dropdownMenu}>
              {statusOptions.map(option => (
                <TouchableOpacity
                  key={option.value}
                  style={styles.dropdownItem}
                  onPress={() => {
                    updateField('status', option.value);
                    setShowStatusDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>{option.label}</Text>
                  {formData.status === option.value && (
                    <TickCircle size={20} color={colors.inputText} variant="Bold" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Service Name */}
        <View style={styles.fieldContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={formData.serviceName}
              onChangeText={value => updateField('serviceName', value)}
              placeholder={t('provider.addService.serviceName')}
              placeholderTextColor={colors.inputText}
            />
          </View>
        </View>

        {/* Category Dropdown */}
        <View style={styles.fieldContainer}>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowCategoryDropdown(!showCategoryDropdown)}
          >
            <Text style={styles.dropdownText}>
              {formData.categoryLabel || t('provider.addService.category')}
            </Text>
            <ArrowDown2 size={20} color={colors.inputText} variant="Bold" />
          </TouchableOpacity>
          {showCategoryDropdown && categoryOptions.length > 0 && (
            <View style={styles.dropdownMenu}>
              {categoryOptions.map(option => (
                <TouchableOpacity
                  key={option.id}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setFormData(prev => ({
                      ...prev,
                      categoryId: option.id,
                      categoryLabel: option.label,
                    }));
                    setShowCategoryDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>{option.label}</Text>
                  {formData.categoryId === option.id && (
                    <TickCircle size={20} color={colors.inputText} variant="Bold" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Location */}
        <View style={styles.fieldContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={formData.location}
              onChangeText={value => updateField('location', value)}
              placeholder={t('provider.addService.location')}
              placeholderTextColor={colors.inputText}
            />
          </View>
        </View>

        {/* Starting Price */}
        <View style={styles.fieldContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={formData.startingPrice}
              onChangeText={value => updateField('startingPrice', value)}
              placeholder={t('provider.addService.startingPrice')}
              placeholderTextColor={colors.inputText}
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Short Description */}
        <View style={styles.fieldContainer}>
          <View style={[styles.inputWrapper, styles.textAreaWrapper]}>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.shortDescription}
              onChangeText={value => updateField('shortDescription', value)}
              placeholder={t('provider.addService.shortDescription')}
              placeholderTextColor={colors.inputText}
              multiline={true}
              numberOfLines={4}
            />
            <ArrowDown2
              size={20}
              color={colors.inputBackground}
              variant="Bold"
              style={styles.textAreaIcon}
            />
          </View>
        </View>

        {/* Select Services */}
        <View style={styles.fieldContainer}>
          <TouchableOpacity style={styles.dropdown}>
            <Text style={styles.dropdownText}>
              {t('provider.addService.selectServices')}
            </Text>
            <ArrowDown2 size={20} color={colors.inputText} variant="Bold" />
          </TouchableOpacity>
        </View>

        {/* Attach Media */}
        <View style={styles.mediaContainer}>
          <View style={styles.mediaHeader}>
            <View style={styles.mediaTitleContainer}>
              <GalleryAdd size={20} color={colors.secondary} variant="Bold" />
              <Text style={styles.mediaTitle}>
                {t('provider.addService.attachMedia')}
              </Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.uploadText}>
                {t('provider.addService.upload')}
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.mediaList}
          >
            {formData.media.length > 0 ? (
              formData.media.map(item => (
                <View key={item.id} style={styles.mediaItem}>
                  <FastImage
                    source={{
                      uri: item.uri,
                      priority: FastImage.priority.normal,
                    }}
                    style={styles.mediaImage}
                  />
                  <View style={styles.mediaOverlay} />
                </View>
              ))
            ) : (
              <Text style={styles.noMediaText}>{t('common.notAvailable')}</Text>
            )}
          </ScrollView>
        </View>

        {/* Save Button */}
        <Button
          title={
            isLoading
              ? t('common.saving')
              : t('provider.addService.saveChanges')
          }
          onPress={handleSave}
          style={[styles.saveButton, isLoading && styles.saveButtonDisabled]}
          textStyle={styles.saveButtonText}
          disabled={isLoading}
        >
          {isLoading && (
            <ActivityIndicator
              size="small"
              color={colors.white}
              style={styles.loader}
            />
          )}
        </Button>

        <View style={styles.bottomSpacing} />
      </ScrollView>
      )}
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
  fieldContainer: {
    marginHorizontal: wp(24),
    marginBottom: hp(16),
  },
  inputWrapper: {
    height: hp(49),
    backgroundColor: colors.inputBackground,
    borderRadius: 8,
    justifyContent: 'center',
    paddingHorizontal: wp(14),
  },
  input: {
    ...typography.medium,
    fontSize: 14,
    color: colors.inputText,
    height: '100%',
  },
  dropdown: {
    height: hp(49),
    backgroundColor: colors.inputBackground,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(14),
  },
  dropdownText: {
    ...typography.medium,
    fontSize: 14,
    color: colors.inputText,
  },
  dropdownMenu: {
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    marginTop: spacing(4),
    overflow: 'hidden',
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp(12),
    paddingHorizontal: wp(14),
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(32, 67, 66, 0.2)',
  },
  dropdownItemText: {
    ...typography.medium,
    fontSize: 14,
    color: colors.inputText,
  },
  textAreaWrapper: {
    height: hp(178),
    alignItems: 'flex-start',
    paddingTop: hp(14),
  },
  textArea: {
    height: '100%',
    textAlignVertical: 'top',
    width: '100%',
  },
  textAreaIcon: {
    position: 'absolute',
    right: wp(14),
    top: hp(14),
  },
  mediaContainer: {
    marginHorizontal: wp(24),
    marginBottom: hp(16),
    backgroundColor: colors.inputBackground,
    borderRadius: 8,
    padding: hp(14),
    height: hp(134),
  },
  mediaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(12),
  },
  mediaTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mediaTitle: {
    ...typography.medium,
    fontSize: 14,
    color: colors.bgCream,
    marginLeft: wp(8),
  },
  uploadText: {
    ...typography.semibold,
    fontSize: 14,
    color: colors.inputText,
    textDecorationLine: 'underline',
  },
  mediaList: {
    flexDirection: 'row',
    gap: wp(12),
    alignItems: 'center',
  },
  noMediaText: {
    ...typography.bodySmall,
    color: colors.inputText,
  },
  mediaItem: {
    width: wp(126),
    height: hp(75),
    borderRadius: 10,
    overflow: 'hidden',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
  },
  mediaOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  saveButton: {
    marginHorizontal: wp(24),
    marginTop: hp(16),
    backgroundColor: colors.secondary,
    borderRadius: 15,
    height: hp(50),
  },
  saveButtonText: {
    ...typography.semibold,
    fontSize: 18,
    color: colors.white,
  },
  saveButtonDisabled: {
    opacity: 0.7,
  },
  loader: {
    marginLeft: wp(8),
  },
  bottomSpacing: {
    height: hp(40),
  },
  // Skeleton styles
  skeletonBlock: {
    backgroundColor: 'rgba(32, 67, 66, 0.1)',
    borderRadius: borderRadius(12),
  },
  skeletonDropdown: {
    height: hp(49),
    borderRadius: 8,
  },
  skeletonInput: {
    height: hp(49),
    borderRadius: 8,
  },
  skeletonTextArea: {
    height: hp(178),
    borderRadius: 8,
  },
  skeletonMediaTitle: {
    width: wp(120),
    height: hp(20),
    borderRadius: borderRadius(4),
  },
  skeletonUploadText: {
    width: wp(50),
    height: hp(16),
    borderRadius: borderRadius(4),
  },
  skeletonMediaItem: {
    width: wp(126),
    height: hp(75),
    borderRadius: 10,
  },
  skeletonButton: {
    height: hp(50),
    borderRadius: 15,
  },
});

export default EditServiceScreen;
