import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  Modal,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { launchImageLibrary } from 'react-native-image-picker';
import { colors, typography, spacing, borderRadius, ArrowDown2, GalleryAdd, TickCircle } from '../../../theme';
import { wp, hp } from '../../../utils/responsive';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import Button from '../../../components/ui/Button';
import { useTranslation } from '../../../hooks/useTranslation';
import {
  useCreateServiceMutation,
  useGetServiceCategoriesQuery,
} from '../../../features/provider/servicesApi';

const AddServiceScreen = ({ navigation }) => {
  console.log('AddServiceScreen mounted');
  const { t } = useTranslation();
  const [createService, { isLoading }] = useCreateServiceMutation();
  const { data: categoriesResponse } = useGetServiceCategoriesQuery();
  const [formData, setFormData] = useState({
    status: 'active',
    title: '',
    categoryId: '',
    categoryLabel: '',
    location: '',
    latitude: '',
    longitude: '',
    starting_price: '',
    description: '',
    services: [],
    attachments: [],
  });

  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);
  const [serviceInput, setServiceInput] = useState('');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationSearchQuery, setLocationSearchQuery] = useState('');
  const [mockSearchResults, setMockSearchResults] = useState([]);

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleAdd = async () => {
    try {
      // Build services array with proper indexing
      const servicesArray = formData.services.map((service, index) => ({
        [`services[${index}]`]: service,
      }));

      // Build FormData for file uploads
      const formDataToSend = new FormData();
      formDataToSend.append('status', formData.status);
      formDataToSend.append('title', formData.title);
      formDataToSend.append('category_id', formData.categoryId);
      formDataToSend.append('latitude', String(formData.latitude));
      formDataToSend.append('longitude', String(formData.longitude));
      formDataToSend.append('starting_price', String(formData.starting_price));
      formDataToSend.append('description', formData.description);

      // Add services array
      formData.services.forEach((service, index) => {
        formDataToSend.append(`services[${index}]`, service);
      });

      // Add attachments
      formData.attachments.forEach((attachment, index) => {
        if (attachment.uri) {
          formDataToSend.append(`attachments[${index}]`, {
            uri: attachment.uri,
            type: attachment.type || 'image/jpeg',
            name: attachment.name || `attachment_${index}.jpg`,
          });
        }
      });

      await createService(formDataToSend).unwrap();
      console.log('Service created successfully');
      navigation.goBack();
    } catch (err) {
      console.error('Failed to create service:', err);
      // TODO: Show error toast
    }
  };

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddService = () => {
    if (serviceInput.trim()) {
      setFormData(prev => ({
        ...prev,
        services: [...prev.services, serviceInput.trim()],
      }));
      setServiceInput('');
    }
  };

  const handleRemoveService = (index) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index),
    }));
  };

  const handleMediaUpload = () => {
    const options = {
      mediaType: 'photo',
      selectionLimit: 2,
      includeBase64: false,
      quality: 1,
    };

    launchImageLibrary(options, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.error('ImagePicker Error: ', response.errorMessage);
        Alert.alert('Error', 'Failed to pick image');
      } else if (response.assets) {
        const newAttachments = response.assets.map(asset => ({
          uri: asset.uri,
          type: asset.type || 'image/jpeg',
          name: asset.fileName || `image_${Date.now()}.jpg`,
        }));
        setFormData(prev => ({
          ...prev,
          attachments: [...prev.attachments, ...newAttachments].slice(0, 2),
        }));
      }
    });
  };

  const handleRemoveAttachment = (index) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index),
    }));
  };

  const handleLocationSearch = (query) => {
    setLocationSearchQuery(query);
    // Mock Google Maps search results
    if (query.length > 2) {
      const mockResults = [
        {
          id: 1,
          name: `${query} - Main Street`,
          address: `123 Main Street, ${query}`,
          latitude: (Math.random() * 180 - 90).toFixed(6),
          longitude: (Math.random() * 360 - 180).toFixed(6),
        },
        {
          id: 2,
          name: `${query} - Downtown`,
          address: `456 Downtown Ave, ${query}`,
          latitude: (Math.random() * 180 - 90).toFixed(6),
          longitude: (Math.random() * 360 - 180).toFixed(6),
        },
        {
          id: 3,
          name: `${query} - City Center`,
          address: `789 City Center Blvd, ${query}`,
          latitude: (Math.random() * 180 - 90).toFixed(6),
          longitude: (Math.random() * 360 - 180).toFixed(6),
        },
      ];
      setMockSearchResults(mockResults);
    } else {
      setMockSearchResults([]);
    }
  };

  const handleSelectLocation = (place) => {
    setFormData(prev => ({
      ...prev,
      location: place.name,
      latitude: place.latitude,
      longitude: place.longitude,
    }));
    setShowLocationModal(false);
    setLocationSearchQuery('');
    setMockSearchResults([]);
  };

  const statusOptions = [
    { value: 'active', label: t('filter.serviceStatuses.active') },
    { value: 'inactive', label: t('filter.serviceStatuses.inactive') },
  ];
  const categoryOptions = (categoriesResponse?.data || []).map(cat => ({
    id: String(cat.id),
    label: cat.name,
  }));
  const selectedStatusLabel =
    statusOptions.find(s => s.value === formData.status)?.label ||
    t('filter.status');

  return (
    <View style={styles.container}>
      <UnifiedHeader
        title={t('provider.addService.title')}
        variant="default"
        showBackButton={true}
        onBackPress={handleBackPress}
        backgroundColor={colors.bgCream}
      />

      <ScrollView style={styles.scrollView}>
        {/* Status Dropdown */}
        <View style={styles.fieldContainer}>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowStatusDropdown(!showStatusDropdown)}
          >
            <Text style={styles.dropdownText}>{t('filter.status')}</Text>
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

        {/* Service Title */}
        <View style={styles.fieldContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={formData.title}
              onChangeText={value => updateField('title', value)}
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
          <TouchableOpacity
            style={styles.inputWrapper}
            onPress={() => setShowLocationModal(true)}
          >
            <Text style={[styles.input, { lineHeight: hp(49) }]}>
              {formData.location || t('provider.addService.location')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Starting Price */}
        <View style={styles.fieldContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={formData.starting_price}
              onChangeText={value => updateField('starting_price', value)}
              placeholder={t('provider.addService.startingPrice')}
              placeholderTextColor={colors.inputText}
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Description */}
        <View style={styles.fieldContainer}>
          <View style={[styles.inputWrapper, styles.textAreaWrapper]}>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.description}
              onChangeText={value => updateField('description', value)}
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
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={serviceInput}
              onChangeText={setServiceInput}
              placeholder={t('provider.addService.selectServices')}
              placeholderTextColor={colors.inputText}
              onSubmitEditing={handleAddService}
            />
          </View>
          {formData.services.length > 0 && (
            <View style={styles.servicesList}>
              {formData.services.map((service, index) => (
                <View key={index} style={styles.serviceTag}>
                  <Text style={styles.serviceTagText}>{service}</Text>
                  <TouchableOpacity onPress={() => handleRemoveService(index)}>
                    <Text style={styles.serviceTagRemove}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}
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
            <TouchableOpacity onPress={handleMediaUpload}>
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
            {formData.attachments.map((item, index) => (
              <View key={index} style={styles.mediaItem}>
                <FastImage
                  source={{
                    uri: item.uri,
                    priority: FastImage.priority.normal,
                  }}
                  style={styles.mediaImage}
                />
                <View style={styles.mediaOverlay} />
                <TouchableOpacity
                  style={styles.removeMediaButton}
                  onPress={() => handleRemoveAttachment(index)}
                >
                  <Text style={styles.removeMediaText}>×</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Add Service Button */}
        <Button
          title={
            isLoading ? t('common.saving') : t('provider.services.addService')
          }
          onPress={handleAdd}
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

      {/* Location Search Modal */}
      <Modal
        visible={showLocationModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowLocationModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {t('provider.addService.location') || 'Search Location'}
              </Text>
              <TouchableOpacity onPress={() => setShowLocationModal(false)}>
                <Text style={styles.modalClose}>×</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.searchInputWrapper}>
              <TextInput
                style={styles.searchInput}
                placeholder={t('placeholders.searchPlace')}
                placeholderTextColor='rgba(32, 67, 66, 0.5)'
                value={locationSearchQuery}
                onChangeText={handleLocationSearch}
                autoFocus={true}
              />
            </View>
            <ScrollView style={styles.searchResults}>
              {mockSearchResults.map(place => (
                <TouchableOpacity
                  key={place.id}
                  style={styles.searchResultItem}
                  onPress={() => handleSelectLocation(place)}
                >
                  <Text style={styles.searchResultName}>{place.name}</Text>
                  <Text style={styles.searchResultAddress}>{place.address}</Text>
                </TouchableOpacity>
              ))}
              {mockSearchResults.length === 0 && locationSearchQuery.length > 2 && (
                <Text style={styles.noResults}>{t('common.noResults')}</Text>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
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
    position: 'relative',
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
  removeMediaButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: colors.secondary,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeMediaText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 20,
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
  servicesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: hp(8),
    gap: wp(8),
  },
  serviceTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputText,
    borderRadius: 16,
    paddingHorizontal: wp(12),
    paddingVertical: hp(6),
  },
  serviceTagText: {
    ...typography.medium,
    fontSize: 12,
    color: colors.white,
    marginRight: wp(4),
  },
  serviceTagRemove: {
    ...typography.semibold,
    fontSize: 16,
    color: colors.white,
  },
  locationIcon: {
    position: 'absolute',
    right: wp(14),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.bgCream,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: hp(500),
    paddingHorizontal: wp(24),
    paddingTop: hp(20),
    paddingBottom: hp(30),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(20),
  },
  modalTitle: {
    ...typography.semibold,
    fontSize: 18,
    color: colors.inputText,
  },
  modalClose: {
    ...typography.semibold,
    fontSize: 24,
    color: colors.inputText,
  },
  searchInputWrapper: {
    backgroundColor: colors.inputBackground,
    borderRadius: 8,
    paddingHorizontal: wp(14),
    paddingVertical: hp(12),
    marginBottom: hp(16),
  },
  searchInput: {
    ...typography.medium,
    fontSize: 14,
    color: colors.inputText,
  },
  searchResults: {
    flex: 1,
  },
  searchResultItem: {
    backgroundColor: colors.inputBackground,
    borderRadius: 8,
    padding: wp(14),
    marginBottom: hp(8),
  },
  searchResultName: {
    ...typography.semibold,
    fontSize: 14,
    color: colors.inputText,
    marginBottom: hp(4),
  },
  searchResultAddress: {
    ...typography.medium,
    fontSize: 12,
    color: 'rgba(32, 67, 66, 0.5)',
  },
  noResults: {
    ...typography.medium,
    fontSize: 14,
    color: 'rgba(32, 67, 66, 0.5)',
    textAlign: 'center',
    marginTop: hp(20),
  },
});

export default AddServiceScreen;
