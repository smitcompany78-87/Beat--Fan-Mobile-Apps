/**
 * Profile Setup Screen
 * Screen for setting up provider profile after subscription
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  PermissionsAndroid,
  ActionSheetIOS,
  ScrollView,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { useToast } from '../../../hooks/useToast';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  colors,
  typography,
  createIconProps,
  iconDefaults,
  getIconByName,
  wp,
  hp,
  fontSize,
  spacing,
  borderRadius,
  FontFamily,
} from '../../../theme';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import BaseInput from '../../../components/ui/BaseInput';
import Dropdown from '../../../components/ui/Dropdown';
import { PrimaryButton } from '../../../components/ui/Buttons';
import { useAuth, normalizeUser } from '../../../context/AuthContext';
import { useGetProfileQuery } from '../../../features/user/userApi';
import { useTranslation } from '../../../hooks/useTranslation';
import { useAddOrUpdateProviderDetailsMutation } from '../../../features/provider/providerApi';
import DocumentPicker from '@react-native-documents/picker';
import { useSubscribeMutation } from '../../../features/subscription/subscriptionApi';
import {
  setRegistrationState,
  clearRegistrationState,
} from '../../../utils/storage';
import {
  checkAndRequestStoragePermissions,
  checkAndRequestCameraPermission,
  showPermissionAlert,
  openAppSettings,
} from '../../../utils/permissions';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';

const SkeletonBlock = ({ style }) => (
  <View style={[styles.skeletonBlock, style]} />
);

const ProfileSetupSkeleton = ({ title, t }) => (
  <AutoScrollView
    style={styles.container}
    contentContainerStyle={styles.content}
    keyboardAware={true}
  >
    <View style={styles.header}>
      <Text style={styles.headerTitle}>{title}</Text>
    </View>

    <View style={styles.profileSection}>
      <SkeletonBlock style={styles.skeletonAvatar} />
    </View>

    <View style={styles.skeletonInputShell}>
      <Text style={styles.skeletonStaticInputText}>
        {t('auth.activityType')}
      </Text>
    </View>

    <View style={styles.skeletonInputShell}>
      <Text style={styles.skeletonStaticInputText}>
        {t('auth.instruments')}
      </Text>
    </View>

    <View style={styles.skeletonTextAreaShell}>
      <Text style={styles.skeletonStaticInputText}>{t('auth.bio')}</Text>
      <SkeletonBlock style={styles.skeletonTextAreaLine} />
      <SkeletonBlock style={styles.skeletonTextAreaLineShort} />
    </View>

    <View style={styles.skeletonInputShell}>
      <Text style={styles.skeletonStaticInputText}>{t('auth.city')}</Text>
    </View>

    <View style={styles.skeletonInputShell}>
      <Text style={styles.skeletonStaticInputText}>{t('auth.email')}</Text>
    </View>

    <View style={styles.skeletonInputShell}>
      <Text style={styles.skeletonStaticInputText}>{t('auth.phone')}</Text>
    </View>

    <View style={styles.skeletonSocialSection}>
      <Text style={styles.skeletonStaticInputText}>
        {t('auth.addSocialLinks')}
      </Text>
      <View style={styles.skeletonSocialRow}>
        <View style={[styles.skeletonInputShell, styles.skeletonFieldNoMargin]}>
          <Text style={styles.skeletonStaticInputText}>
            {t('auth.addSocialLinksPlaceholder')}
          </Text>
        </View>
        <View style={styles.skeletonPlusButtonStatic}>
          <Text style={styles.skeletonPlusText}>+</Text>
        </View>
      </View>
    </View>

    <View style={styles.skeletonTextAreaShell}>
      <Text style={styles.skeletonStaticInputText}>
        {t('auth.previousWork')}
      </Text>
      <SkeletonBlock style={styles.skeletonTextAreaLine} />
      <SkeletonBlock style={styles.skeletonTextAreaLineShort} />
    </View>

    <View style={styles.skeletonUploadBox}>
      <Text style={styles.skeletonStaticInputText}>
        {t('provider.addService.attachMedia')}
      </Text>
      <Text style={styles.skeletonUploadBtnText}>
        {t('provider.addService.upload')}
      </Text>
    </View>

    <View style={styles.skeletonPrimaryButton}>
      <Text style={styles.skeletonPrimaryButtonText}>
        {t('auth.saveChanges')}
      </Text>
    </View>
  </AutoScrollView>
);

const MAX_PROFILE_IMAGE_SIZE_KB = 2048;
const MAX_PROFILE_IMAGE_SIZE_BYTES = MAX_PROFILE_IMAGE_SIZE_KB * 1024;

const ProfileSetupScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const { user, updateUser, setPendingRegistration, isAuthenticated } =
    useAuth();

  // Get provider type, subscription, and registration data from route params
  const {
    providerType,
    subscription,
    isEditMode = false,
    registrationData,
  } = route.params || {};

  // Provider profile tab: subscribe to /user/profile; RTK serves cache from splash/login
  const {
    data: profileResponse,
    isLoading: isProfileLoading,
    isFetching: isProfileFetching,
  } = useGetProfileQuery(undefined, {
    skip: !isEditMode || !isAuthenticated,
    refetchOnMountOrArgChange: false,
  });

  const profileUser = React.useMemo(() => {
    const fromApi = profileResponse?.data;
    if (fromApi) {
      return normalizeUser(fromApi);
    }
    return user ? normalizeUser(user) : null;
  }, [profileResponse, user]);

  const showProfileSkeleton =
    isEditMode &&
    isAuthenticated &&
    !profileResponse?.data &&
    (isProfileLoading || isProfileFetching);

  // Get icons from theme
  const I3DSquare = getIconByName('I3DSquare');
  const Pause = getIconByName('Pause');
  const GlobalSearch = getIconByName('GlobalSearch');
  const Sms = getIconByName('Sms');
  const AttachSquare = getIconByName('AttachSquare');
  const NoteText = getIconByName('NoteText');
  const GalleryAdd = getIconByName('GalleryAdd');
  const Camera = getIconByName('Camera');

  const { showSignupSuccess, showToast, hideToast } = useToast();

  // Save registration state when component mounts (only in signup mode)
  useEffect(() => {
    if (!isEditMode && providerType && subscription && registrationData) {
      setRegistrationState({
        currentScreen: 'ProfileSetup',
        registrationData,
        providerType,
        subscription,
      });
    }
  }, [isEditMode, providerType, subscription, registrationData]);

  // RTK Query mutations
  const [addOrUpdateProviderDetails, { isLoading: isSavingProviderDetails }] =
    useAddOrUpdateProviderDetailsMutation();
  const [subscribe, { isLoading: isSubscribing }] = useSubscribeMutation();

  const normalizeDropdownValue = value => {
    if (value == null || value === '') {
      return null;
    }
    if (Array.isArray(value)) {
      return value.length > 0 ? String(value[0]).toLowerCase() : null;
    }
    return String(value).toLowerCase();
  };

  const buildOptionsWithValue = (options, value) => {
    const normalized = normalizeDropdownValue(value);
    if (!normalized) {
      return options;
    }
    const exists = options.some(
      opt => String(opt.id).toLowerCase() === normalized,
    );
    if (exists) {
      return options;
    }
    const displayLabel =
      typeof value === 'string' && value.toLowerCase() !== normalized
        ? value
        : normalized.charAt(0).toUpperCase() + normalized.slice(1);
    return [...options, { id: normalized, label: displayLabel }];
  };

  const getProfileFormValues = sourceUser => {
    if (!sourceUser) {
      return {
        activityType: null,
        instruments: null,
        bio: '',
        city: null,
        email: '',
        phone: '',
        socialLinks: [''],
        previousWork: '',
      };
    }

    const detail = sourceUser.user_detail || {};
    const links = detail.social_links
      ? Array.isArray(detail.social_links)
        ? detail.social_links
        : String(detail.social_links)
            .split(',')
            .map(s => s.trim())
            .filter(Boolean)
      : [];

    return {
      activityType: normalizeDropdownValue(
        detail.activity_type || sourceUser.activity_type,
      ),
      instruments: normalizeDropdownValue(detail.instruments),
      bio: detail.bio || sourceUser.bio || '',
      city: normalizeDropdownValue(detail.city || sourceUser.city),
      email: sourceUser.email || '',
      phone: detail.phone || sourceUser.phone || '',
      socialLinks: links.length > 0 ? links : [''],
      previousWork: detail.previous_work || '',
    };
  };

  const editFormSeed = isEditMode ? getProfileFormValues(profileUser) : null;

  // Map server media objects (URLs) into attachment-like objects used by the form
  const mapMediaToAttachments = mediaArr => {
    if (!Array.isArray(mediaArr) || mediaArr.length === 0) return [];
    return mediaArr
      .map((m, i) => {
        // Support different backend shapes: { attachment_url, attachment_type, filename, mime }, { url }, or plain string
        const uri =
          m?.attachment_url ||
          m?.url ||
          m?.path ||
          m?.file ||
          (typeof m === 'string' ? m : null);
        const name =
          m?.filename ||
          m?.name ||
          (typeof uri === 'string' ? uri.split('/').pop() : `media-${i}`);
        const type =
          m?.attachment_type ||
          m?.mime ||
          (/(jpe?g|png|gif|webp)$/i.test(name)
            ? 'image/*'
            : 'application/octet-stream');
        if (!uri) return null;
        return {
          id: m?.id || m?.attachment_id || null,
          uri,
          name,
          type,
          isRemote: true,
          serverObject: m,
        };
      })
      .filter(Boolean);
  };

  const mapUserProfileImage = sourceUser => {
    const detail = sourceUser?.user_detail || {};
    const uri =
      detail?.image ||
      detail?.profile_image ||
      detail?.avatar ||
      sourceUser?.image ||
      sourceUser?.profile_image ||
      sourceUser?.avatar ||
      sourceUser?.profile_picture ||
      sourceUser?.photo ||
      null;

    if (!uri) return null;

    const filename =
      typeof uri === 'string' ? uri.split('/').pop() : 'profile-image';

    return {
      uri,
      name: filename || 'profile-image',
      type: /\.(jpe?g|png|gif|webp)$/i.test(filename || '')
        ? 'image/*'
        : 'application/octet-stream',
      isRemote: true,
    };
  };

  const initialActivityType = isEditMode ? editFormSeed.activityType : null;
  const initialInstruments = isEditMode ? editFormSeed.instruments : null;
  const initialBio = isEditMode ? editFormSeed.bio : '';
  const initialCity = isEditMode ? editFormSeed.city : null;
  const initialEmail = isEditMode
    ? editFormSeed.email
    : registrationData?.email || '';
  const initialPhone = isEditMode
    ? editFormSeed.phone
    : registrationData?.phone || '';
  const initialSocialLinks = isEditMode ? editFormSeed.socialLinks : [''];
  const initialPreviousWork = isEditMode ? editFormSeed.previousWork : '';
  const initialProfileImage = isEditMode
    ? mapUserProfileImage(profileUser)
    : null;

  // Prefill attachments from profileUser if available (provider media may live under user_detail or media)
  const initialAttachments = isEditMode
    ? mapMediaToAttachments(
        profileUser?.user_detail?.attachments ||
          profileUser?.user_detail?.media ||
          profileUser?.attachments ||
          profileUser?.media ||
          [],
      )
    : [];

  // Form state
  const [activityType, setActivityType] = useState(initialActivityType);
  const [instruments, setInstruments] = useState(initialInstruments);
  const [bio, setBio] = useState(initialBio);
  const [city, setCity] = useState(initialCity);
  const [email, setEmail] = useState(initialEmail);
  const [phone, setPhone] = useState(initialPhone);
  // social links as array of strings
  const [socialLinks, setSocialLinks] = useState(initialSocialLinks || []);
  const [previousWork, setPreviousWork] = useState(initialPreviousWork);
  const [profileImage, setProfileImage] = useState(initialProfileImage);
  const [coverImage, setCoverImage] = useState(null);
  // Single source of truth for all attachments (remote already-on-server + new local files)
  const [attachments, setAttachments] = useState(initialAttachments);

  // Remove an attachment — block if it would leave the array empty
  const handleRemoveAttachment = index => {
    setAttachments(prev => {
      if (prev.length <= 1) {
        showToast({
          type: 'custom',
          title: 'Attachment required',
          message: 'Please keep at least one attachment.',
        });
        return prev;
      }
      return prev.filter((_, i) => i !== index);
    });
  };

  // Track whether we have already seeded remote attachments from the profile so we
  // don't overwrite locally-added files when profileUser updates a second time.
  const remoteAttachmentsSeedRef = React.useRef(false);
  const profileImageTouchedRef = React.useRef(false);

  // Refresh form when /user/profile cache updates (splash, login, or after save)
  useEffect(() => {
    if (!isEditMode || !profileUser) {
      return;
    }

    const next = getProfileFormValues(profileUser);
    setActivityType(next.activityType);
    setInstruments(next.instruments);
    setBio(next.bio);
    setCity(next.city);
    setEmail(next.email);
    setPhone(next.phone);
    setSocialLinks(next.socialLinks);
    setPreviousWork(next.previousWork);

    if (!profileImageTouchedRef.current) {
      setProfileImage(mapUserProfileImage(profileUser));
    }

    // Only seed remote attachments on the FIRST load — after that the user may have
    // added/removed local files and we must not overwrite their changes.
    if (!remoteAttachmentsSeedRef.current) {
      remoteAttachmentsSeedRef.current = true;
      setAttachments(
        mapMediaToAttachments(
          profileUser?.user_detail?.attachments ||
            profileUser?.user_detail?.media ||
            profileUser?.attachments ||
            profileUser?.media ||
            [],
        ),
      );
    }
  }, [isEditMode, profileUser]);

  // Dropdown options
  const activityTypes = [
    { id: 'music', label: t('auth.music') },
    { id: 'dj', label: 'DJ' },
    { id: 'singer', label: t('auth.singer') },
  ];

  const instrumentOptions = [
    { id: 'guitar', label: t('filter.instruments.guitar') },
    { id: 'piano', label: t('filter.instruments.piano') },
    { id: 'drums', label: t('filter.instruments.drums') },
    { id: 'violin', label: 'Violin' },
    { id: 'vocals', label: t('filter.instruments.vocals') },
    { id: 'bass', label: 'Bass' },
  ];

  const cityOptions = [
    { id: 'riyadh', label: 'Riyadh' },
    { id: 'jeddah', label: 'Jeddah' },
    { id: 'dammam', label: 'Dammam' },
    { id: 'mecca', label: 'Mecca' },
    { id: 'medina', label: 'Medina' },
  ];

  const activityTypeOptions = buildOptionsWithValue(
    activityTypes,
    activityType,
  );
  const instrumentDropdownOptions = buildOptionsWithValue(
    instrumentOptions,
    instruments,
  );
  const cityDropdownOptions = buildOptionsWithValue(cityOptions, city);

  const prepareInstruments = value =>
    Array.isArray(value) ? value : value ? [value] : [];

  const isProfileImageWithinLimit = imageFile => {
    if (!imageFile || imageFile.isRemote) return true;
    if (typeof imageFile.size !== 'number') return true;

    if (imageFile.size > MAX_PROFILE_IMAGE_SIZE_BYTES) {
      showToast({
        type: 'custom',
        title: 'Profile Image Error',
        message: `Profile image must be ${MAX_PROFILE_IMAGE_SIZE_KB}KB or less.`,
      });
      return false;
    }

    return true;
  };

  const handleConfirm = async () => {
    if (isEditMode) {
      try {
        // Ensure at least one attachment exists (backend requirement)
        if (!attachments || attachments.length === 0) {
          showToast({
            type: 'custom',
            title: 'Attachment required',
            message: 'Please add at least one attachment before saving.',
          });
          return;
        }

        // Ensure activity type is provided (mandatory field)
        if (!activityType) {
          showToast({
            type: 'custom',
            title: 'Activity Type required',
            message: 'Please select an activity type before saving.',
          });
          return;
        }

        // Ensure instruments is provided (mandatory field)
        if (!instruments || (Array.isArray(instruments) && instruments.length === 0)) {
          showToast({
            type: 'custom',
            title: 'Instruments required',
            message: 'Please select at least one instrument before saving.',
          });
          return;
        }

        // Ensure bio is provided (mandatory field)
        if (!bio || bio.trim() === '') {
          showToast({
            type: 'custom',
            title: 'Bio required',
            message: 'Please provide your bio before saving.',
          });
          return;
        }

        // Ensure city is provided (mandatory field)
        if (!city) {
          showToast({
            type: 'custom',
            title: 'City required',
            message: 'Please select a city before saving.',
          });
          return;
        }

        // Ensure phone is provided (mandatory field)
        if (!phone || phone.trim() === '') {
          showToast({
            type: 'custom',
            title: 'Phone required',
            message: 'Please provide your phone number before saving.',
          });
          return;
        }

        // Ensure email is provided (mandatory field)
        if (!email || email.trim() === '') {
          showToast({
            type: 'custom',
            title: 'Email required',
            message: 'Please provide your email before saving.',
          });
          return;
        }

        // Ensure at least one social link is provided (mandatory field)
        const validSocialLinks = socialLinks.filter(link => link && link.trim() !== '');
        if (!validSocialLinks || validSocialLinks.length === 0) {
          showToast({
            type: 'custom',
            title: 'Social Media Links required',
            message: 'Please add at least one social media link before saving.',
          });
          return;
        }

        // Ensure previous work is provided (mandatory field)
        if (!previousWork || previousWork.trim() === '') {
          showToast({
            type: 'custom',
            title: 'Previous Work required',
            message: 'Please provide your previous work before saving.',
          });
          return;
        }

        if (!isProfileImageWithinLimit(profileImage)) {
          return;
        }

        // Build provider data; we'll send as multipart/form-data if attachments exist
        const providerProfileData = {
          provider_type:
            profileUser?.user_detail?.provider_type || profileUser?.type,
          activity_type: activityType,
          instruments: prepareInstruments(instruments),
          bio,
          city,
          email: email.trim(),
          phone: phone.trim(),
          // ensure social_links is an array (backend expects array)
          social_links: socialLinks.filter(Boolean),
          previous_work: previousWork,
        };

        // Full-replacement approach:
        // Always send ALL attachments (remote + local) as file uploads.
        // The server replaces its attachment list completely with whatever we send.
        // Remote items have a server URL as uri — React Native re-uploads them automatically.
        const fd = new FormData();
        Object.entries(providerProfileData).forEach(([key, value]) => {
          if (value === undefined || value === null) return;
          if (Array.isArray(value)) {
            value.forEach((v, i) => fd.append(`${key}[${i}]`, v));
          } else {
            fd.append(key, String(value));
          }
        });
        // Only send local attachment files to the server, not remote URLs
        const localAttachments = attachments.filter(file => !file.isRemote);
        localAttachments.forEach((file, i) => {
          fd.append(`attachments[${i}]`, {
            uri: file.uri,
            name: file.name || `attachment-${i}`,
            type: file.type || 'application/octet-stream',
          });
        });

        // Send profile image under `image` only when user selected a local file.
        if (profileImage?.uri && !profileImage?.isRemote) {
          fd.append('image', {
            uri: profileImage.uri,
            name: profileImage.name || 'profile-image',
            type: profileImage.type || 'image/*',
          });
        }

        const body = fd;

        const providerDetailsResult = await addOrUpdateProviderDetails(
          body,
        ).unwrap();

        const updatedDetails =
          providerDetailsResult?.data || providerDetailsResult || {};

        // Update local user/profile cache
        await updateUser({
          ...profileUser,
          email: email.trim() || profileUser?.email,
          phone: phone.trim() || profileUser?.phone,
          user_detail: {
            ...(profileUser?.user_detail || {}),
            ...updatedDetails,
          },
        });

        // Use nextScreen (serializable string) instead of onButtonPress (function)
        // to avoid the non-serializable navigation state warning.
        navigation.navigate('Success', {
          successText: t('auth.changesSaved'),
          buttonText: t('common.continue'),
          nextScreen: 'Main',
          nextScreenParams: {
            screen: 'profile',
            params: { isEditMode: true },
          },
        });
      } catch (error) {
        const errorMessage =
          error.data?.message || error.message || 'Unable to update profile';
        showToast({
          type: 'custom',
          title: 'Profile Update Error',
          message: errorMessage,
        });
      }
      return;
    }

    // Signup mode - register provider with all data
    try {
      // Ensure at least one attachment exists (backend requirement)
      if (!attachments || attachments.length === 0) {
        showToast({
          type: 'custom',
          title: 'Attachment required',
          message: 'Please add at least one attachment before continuing.',
        });
        return;
      }

      if (!providerType || !subscription) {
        showToast({
          type: 'custom',
          title: 'Registration Error',
          message: 'Missing provider registration data',
        });
        return;
      }

      // Ensure activity type is provided (mandatory field)
      if (!activityType) {
        showToast({
          type: 'custom',
          title: 'Activity Type required',
          message: 'Please select an activity type before continuing.',
        });
        return;
      }

      // Ensure instruments is provided (mandatory field)
      if (!instruments || (Array.isArray(instruments) && instruments.length === 0)) {
        showToast({
          type: 'custom',
          title: 'Instruments required',
          message: 'Please select at least one instrument before continuing.',
        });
        return;
      }

      // Ensure bio is provided (mandatory field)
      if (!bio || bio.trim() === '') {
        showToast({
          type: 'custom',
          title: 'Bio required',
          message: 'Please provide your bio before continuing.',
        });
        return;
      }

      // Ensure city is provided (mandatory field)
      if (!city) {
        showToast({
          type: 'custom',
          title: 'City required',
          message: 'Please select a city before continuing.',
        });
        return;
      }

      // Ensure phone is provided (mandatory field)
      if (!phone || phone.trim() === '') {
        showToast({
          type: 'custom',
          title: 'Phone required',
          message: 'Please provide your phone number before continuing.',
        });
        return;
      }

      // Ensure email is provided (mandatory field)
      if (!email || email.trim() === '') {
        showToast({
          type: 'custom',
          title: 'Email required',
          message: 'Please provide your email before continuing.',
        });
        return;
      }

      // Ensure at least one social link is provided (mandatory field)
      const validSocialLinks = socialLinks.filter(link => link && link.trim() !== '');
      if (!validSocialLinks || validSocialLinks.length === 0) {
        showToast({
          type: 'custom',
          title: 'Social Media Links required',
          message: 'Please add at least one social media link before continuing.',
        });
        return;
      }

      // Ensure previous work is provided (mandatory field)
      if (!previousWork || previousWork.trim() === '') {
        showToast({
          type: 'custom',
          title: 'Previous Work required',
          message: 'Please provide your previous work before continuing.',
        });
        return;
      }

      // Ensure profile picture is provided (mandatory field for registration)
      if (!profileImage || (typeof profileImage === 'string' && profileImage.trim() === '')) {
        showToast({
          type: 'custom',
          title: 'Profile Picture required',
          message: 'Please upload your profile picture before continuing.',
        });
        return;
      }

      if (!isProfileImageWithinLimit(profileImage)) {
        return;
      }

      const providerProfileData = {
        provider_type: providerType,
        activity_type: activityType,
        instruments: prepareInstruments(instruments),
        bio,
        city,
        email: email.trim(),
        phone: phone.trim(),
        social_links: socialLinks.filter(Boolean),
        previous_work: previousWork,
      };

      // Full-replacement approach: always send everything as FormData.
      const signupFd = new FormData();
      Object.entries(providerProfileData).forEach(([key, value]) => {
        if (value === undefined || value === null) return;
        if (Array.isArray(value)) {
          value.forEach((v, i) => signupFd.append(`${key}[${i}]`, v));
        } else {
          signupFd.append(key, String(value));
        }
      });
      attachments.forEach((file, i) => {
        signupFd.append(`attachments[${i}]`, {
          uri: file.uri,
          name: file.name || `attachment-${i}`,
          type: file.type || 'application/octet-stream',
        });
      });

      if (profileImage?.uri && !profileImage?.isRemote) {
        signupFd.append('image', {
          uri: profileImage.uri,
          name: profileImage.name || 'profile-image',
          type: profileImage.type || 'image/*',
        });
      }

      const [providerDetailsResult] = await Promise.all([
        addOrUpdateProviderDetails(signupFd).unwrap(),
        subscribe({ planId: subscription }).unwrap(),
      ]);

      await clearRegistrationState();
      setPendingRegistration(null);

      const savedProviderDetails =
        providerDetailsResult?.data || providerDetailsResult || {};

      await updateUser({
        ...user,
        email: email.trim() || user?.email,
        phone: phone.trim() || user?.phone,
        subscription,
        provider_type: providerType,
        user_detail: {
          ...(user?.user_detail || {}),
          ...savedProviderDetails,
        },
      });

      showSignupSuccess();
    } catch (error) {
      console.error('Profile setup error:', error);
      const errorMessage =
        error.data?.message || error.message || 'Registration failed';
      showToast({
        type: 'custom',
        title: 'Registration Error',
        message: errorMessage,
      });
    }
  };

  // Social links helpers
  const handleChangeSocialLink = (index, value) => {
    const next = [...socialLinks];
    next[index] = value;
    setSocialLinks(next);
  };

  const handleAddSocialLink = () => setSocialLinks(prev => [...prev, '']);
  const handleRemoveSocialLink = index =>
    setSocialLinks(prev => prev.filter((_, i) => i !== index));

  // detect optional image-picker availability to avoid runtime require error
  const [hasImagePicker, setHasImagePicker] = useState(false);
  useEffect(() => {
    try {
      // dynamic require check
      // eslint-disable-next-line global-require
      require('react-native-image-picker');
      setHasImagePicker(true);
    } catch (e) {
      setHasImagePicker(false);
    }
  }, []);

  // Attachment helpers and option sheet - using comprehensive permission utility
  const handleStoragePermission = async () => {
    const result = await checkAndRequestStoragePermissions();
    
    if (result === true) return true;
    
    if (result && result.neverAskAgain) {
      showPermissionAlert(
        'Permission Required',
        result.message,
        openAppSettings,
        () => console.log('User cancelled opening settings')
      );
      return false;
    }
    
    if (result && !result.success) {
      showToast({
        type: 'custom',
        title: 'Permission Denied',
        message: result.message,
      });
      return false;
    }
    
    return false;
  };

  const handleCameraPermission = async () => {
    const result = await checkAndRequestCameraPermission();
    
    if (result === true) return true;
    
    if (result && result.neverAskAgain) {
      showPermissionAlert(
        'Permission Required',
        result.message,
        openAppSettings,
        () => console.log('User cancelled opening settings')
      );
      return false;
    }
    
    if (result && !result.success) {
      showToast({
        type: 'custom',
        title: 'Permission Denied',
        message: result.message,
      });
      return false;
    }
    
    return false;
  };

  const handlePickFromFiles = async () => {
    try {
      const ok = await handleStoragePermission();
      if (!ok) {
        return;
      }
      const results = await DocumentPicker.pick({
        allowMultiSelection: true,
        type: [
          DocumentPicker.types.images,
          DocumentPicker.types.video,
          DocumentPicker.types.audio,
          DocumentPicker.types.allFiles,
        ],
      });
      const normalizedResults = Array.isArray(results) ? results : [results];
      setAttachments(prev => [...prev, ...normalizedResults]);
    } catch (err) {
      if (DocumentPicker.isCancel && DocumentPicker.isCancel(err)) return;
      console.error('DocumentPicker error (files):', err);
      showToast({
        type: 'custom',
        title: 'Attachment Error',
        message: err?.message || 'Unable to pick files.',
      });
    }
  };

  const handlePickFromLibrary = async () => {
    try {
      const ImagePicker = require('react-native-image-picker');
      const options = { mediaType: 'mixed', selectionLimit: 10 };
      ImagePicker.launchImageLibrary(options, response => {
        if (!response) return;
        if (response.didCancel) return;
        if (response.errorCode) {
          console.warn('ImagePicker error (library)', response.errorMessage);
          showToast({
            type: 'custom',
            title: 'Attachment Error',
            message: 'Unable to pick images from library.',
          });
          return;
        }
        const assets = response.assets || [];
        const normalized = assets.map(a => ({
          uri: a.uri,
          name: a.fileName || (a.uri ? a.uri.split('/').pop() : 'attachment'),
          type: a.type,
          size: a.fileSize,
        }));
        setAttachments(prev => [...prev, ...normalized]);
      });
    } catch (err) {
      console.error('ImagePicker library error:', err);
      showToast({
        type: 'custom',
        title: 'Missing Dependency',
        message:
          'To use Camera/Photos please install react-native-image-picker (https://github.com/react-native-image-picker/react-native-image-picker) and rebuild the app.',
      });
    }
  };

  const handlePickFromCamera = async () => {
    try {
      const ok = await handleCameraPermission();
      if (!ok) {
        return;
      }
      const ImagePicker = require('react-native-image-picker');
      const options = { mediaType: 'photo', saveToPhotos: true };
      ImagePicker.launchCamera(options, response => {
        if (!response) return;
        if (response.didCancel) return;
        if (response.errorCode) {
          console.warn('ImagePicker error (camera)', response.errorMessage);
          showToast({
            type: 'custom',
            title: 'Attachment Error',
            message: 'Unable to capture image.',
          });
          return;
        }
        const assets = response.assets || [];
        const normalized = assets.map(a => ({
          uri: a.uri,
          name: a.fileName || (a.uri ? a.uri.split('/').pop() : 'attachment'),
          type: a.type,
          size: a.fileSize,
        }));
        setAttachments(prev => [...prev, ...normalized]);
      });
    } catch (err) {
      console.error('ImagePicker camera error:', err);
      showToast({
        type: 'custom',
        title: 'Missing Dependency',
        message:
          'To use Camera/Photos please install react-native-image-picker and rebuild the app.',
      });
    }
  };

  const handlePickProfileFromFiles = async () => {
    try {
      const ok = await handleStoragePermission();
      if (!ok) {
        return;
      }

      const result = await DocumentPicker.pick({
        allowMultiSelection: false,
        type: [DocumentPicker.types.images],
      });

      const picked = Array.isArray(result) ? result[0] : result;
      if (!picked?.uri) return;

      const nextImage = {
        uri: picked.uri,
        name:
          picked.name ||
          (picked.uri ? picked.uri.split('/').pop() : 'profile-image'),
        type: picked.type || 'image/*',
        size: picked.size,
        isRemote: false, // Mark as local file to ensure it's uploaded
      };

      if (!isProfileImageWithinLimit(nextImage)) {
        return;
      }

      profileImageTouchedRef.current = true;
      setProfileImage(nextImage);
    } catch (err) {
      if (DocumentPicker.isCancel && DocumentPicker.isCancel(err)) return;
      console.error('DocumentPicker error (profile image):', err);
      showToast({
        type: 'custom',
        title: 'Profile Image Error',
        message: err?.message || 'Unable to pick profile image.',
      });
    }
  };

  const handlePickProfileFromLibrary = async () => {
    try {
      const ok = await handleStoragePermission();
      if (!ok) {
        return;
      }

      const ImagePicker = require('react-native-image-picker');
      const options = {
        mediaType: 'photo',
        selectionLimit: 1,
        quality: 0.7,
        maxWidth: 1600,
        maxHeight: 1600,
      };
      ImagePicker.launchImageLibrary(options, response => {
        if (!response || response.didCancel) return;
        if (response.errorCode) {
          console.warn(
            'ImagePicker error (profile library)',
            response.errorMessage,
          );
          showToast({
            type: 'custom',
            title: 'Profile Image Error',
            message: 'Unable to pick profile image from library.',
          });
          return;
        }

        const asset = response.assets?.[0];
        if (!asset?.uri) return;

        const nextImage = {
          uri: asset.uri,
          name:
            asset.fileName ||
            (asset.uri ? asset.uri.split('/').pop() : 'profile-image'),
          type: asset.type || 'image/*',
          size: asset.fileSize,
          isRemote: false, // Mark as local file to ensure it's uploaded
        };

        if (!isProfileImageWithinLimit(nextImage)) {
          return;
        }

        profileImageTouchedRef.current = true;
        setProfileImage(nextImage);
      });
    } catch (err) {
      console.error('ImagePicker profile library error:', err);
      showToast({
        type: 'custom',
        title: 'Missing Dependency',
        message:
          'To use Camera/Photos please install react-native-image-picker and rebuild the app.',
      });
    }
  };

  const handlePickProfileFromCamera = async () => {
    try {
      const ok = await handleCameraPermission();
      if (!ok) {
        return;
      }

      const ImagePicker = require('react-native-image-picker');
      const options = {
        mediaType: 'photo',
        saveToPhotos: true,
        quality: 0.7,
        maxWidth: 1600,
        maxHeight: 1600,
      };
      ImagePicker.launchCamera(options, response => {
        if (!response || response.didCancel) return;
        if (response.errorCode) {
          console.warn(
            'ImagePicker error (profile camera)',
            response.errorMessage,
          );
          showToast({
            type: 'custom',
            title: 'Profile Image Error',
            message: 'Unable to capture profile image.',
          });
          return;
        }

        const asset = response.assets?.[0];
        if (!asset?.uri) return;

        const nextImage = {
          uri: asset.uri,
          name:
            asset.fileName ||
            (asset.uri ? asset.uri.split('/').pop() : 'profile-image'),
          type: asset.type || 'image/*',
          size: asset.fileSize,
          isRemote: false, // Mark as local file to ensure it's uploaded
        };

        if (!isProfileImageWithinLimit(nextImage)) {
          return;
        }

        profileImageTouchedRef.current = true;
        setProfileImage(nextImage);
      });
    } catch (err) {
      console.error('ImagePicker profile camera error:', err);
      showToast({
        type: 'custom',
        title: 'Missing Dependency',
        message:
          'To use Camera/Photos please install react-native-image-picker and rebuild the app.',
      });
    }
  };

  const openProfileImageOptions = () => {
    if (Platform.OS === 'ios') {
      const options = hasImagePicker
        ? ['Take Photo', 'Photo Library', 'Files', 'Cancel']
        : ['Files', 'Cancel'];
      const CANCEL_INDEX = options.length - 1;

      ActionSheetIOS.showActionSheetWithOptions(
        { options, cancelButtonIndex: CANCEL_INDEX },
        buttonIndex => {
          if (hasImagePicker) {
            if (buttonIndex === 0) handlePickProfileFromCamera();
            else if (buttonIndex === 1) handlePickProfileFromLibrary();
            else if (buttonIndex === 2) handlePickProfileFromFiles();
          } else if (buttonIndex === 0) {
            handlePickProfileFromFiles();
          }
        },
      );
      return;
    }

    if (hasImagePicker) {
      showToast({
        type: 'confirmation',
        title: 'Profile image',
        message: 'Choose an option',
        primaryButtonText: 'Camera',
        secondaryButtonText: 'Photos',
        onPrimaryButtonPress: () => {
          hideToast();
          handlePickProfileFromCamera();
        },
        onSecondaryButtonPress: () => {
          hideToast();
          handlePickProfileFromLibrary();
        },
        height: 240,
      });
    } else {
      showToast({
        type: 'confirmation',
        title: 'Profile image',
        message: 'Choose an option',
        primaryButtonText: 'Files',
        secondaryButtonText: 'Cancel',
        onPrimaryButtonPress: () => {
          hideToast();
          handlePickProfileFromFiles();
        },
        height: 200,
      });
    }
  };

  // Cover image handlers
  const handlePickCoverFromFiles = async () => {
    try {
      const ok = await handleStoragePermission();
      if (!ok) {
        return;
      }

      const result = await DocumentPicker.pick({
        allowMultiSelection: false,
        type: [DocumentPicker.types.images],
      });

      const picked = Array.isArray(result) ? result[0] : result;
      if (!picked?.uri) return;

      const nextImage = {
        uri: picked.uri,
        name:
          picked.name ||
          (picked.uri ? picked.uri.split('/').pop() : 'cover-image'),
        type: picked.type || 'image/*',
        size: picked.size,
        isRemote: false,
      };

      setCoverImage(nextImage);
    } catch (err) {
      if (DocumentPicker.isCancel && DocumentPicker.isCancel(err)) return;
      console.error('DocumentPicker error (cover image):', err);
      showToast({
        type: 'custom',
        title: 'Cover Image Error',
        message: err?.message || 'Unable to pick cover image.',
      });
    }
  };

  const handlePickCoverFromLibrary = async () => {
    try {
      const ok = await handleStoragePermission();
      if (!ok) {
        return;
      }

      const ImagePicker = require('react-native-image-picker');
      const options = {
        mediaType: 'photo',
        selectionLimit: 1,
        quality: 0.7,
        maxWidth: 1600,
        maxHeight: 1600,
      };
      ImagePicker.launchImageLibrary(options, response => {
        if (!response || response.didCancel) return;
        if (response.errorCode) {
          console.warn(
            'ImagePicker error (cover library)',
            response.errorMessage,
          );
          showToast({
            type: 'custom',
            title: 'Cover Image Error',
            message: 'Unable to pick cover image from library.',
          });
          return;
        }

        const asset = response.assets?.[0];
        if (!asset?.uri) return;

        const nextImage = {
          uri: asset.uri,
          name:
            asset.fileName ||
            (asset.uri ? asset.uri.split('/').pop() : 'cover-image'),
          type: asset.type || 'image/*',
          size: asset.fileSize,
          isRemote: false,
        };

        setCoverImage(nextImage);
      });
    } catch (err) {
      console.error('ImagePicker cover library error:', err);
      showToast({
        type: 'custom',
        title: 'Missing Dependency',
        message:
          'To use Camera/Photos please install react-native-image-picker and rebuild the app.',
      });
    }
  };

  const handlePickCoverFromCamera = async () => {
    try {
      const ok = await handleCameraPermission();
      if (!ok) {
        return;
      }

      const ImagePicker = require('react-native-image-picker');
      const options = {
        mediaType: 'photo',
        saveToPhotos: true,
        quality: 0.7,
        maxWidth: 1600,
        maxHeight: 1600,
      };
      ImagePicker.launchCamera(options, response => {
        if (!response || response.didCancel) return;
        if (response.errorCode) {
          console.warn(
            'ImagePicker error (cover camera)',
            response.errorMessage,
          );
          showToast({
            type: 'custom',
            title: 'Cover Image Error',
            message: 'Unable to capture cover image.',
          });
          return;
        }

        const asset = response.assets?.[0];
        if (!asset?.uri) return;

        const nextImage = {
          uri: asset.uri,
          name:
            asset.fileName ||
            (asset.uri ? asset.uri.split('/').pop() : 'cover-image'),
          type: asset.type || 'image/*',
          size: asset.fileSize,
          isRemote: false,
        };

        setCoverImage(nextImage);
      });
    } catch (err) {
      console.error('ImagePicker cover camera error:', err);
      showToast({
        type: 'custom',
        title: 'Missing Dependency',
        message:
          'To use Camera/Photos please install react-native-image-picker and rebuild the app.',
      });
    }
  };

  const openCoverImageOptions = () => {
    if (Platform.OS === 'ios') {
      const options = hasImagePicker
        ? ['Take Photo', 'Photo Library', 'Files', 'Cancel']
        : ['Files', 'Cancel'];
      const CANCEL_INDEX = options.length - 1;

      ActionSheetIOS.showActionSheetWithOptions(
        { options, cancelButtonIndex: CANCEL_INDEX },
        buttonIndex => {
          if (hasImagePicker) {
            if (buttonIndex === 0) handlePickCoverFromCamera();
            else if (buttonIndex === 1) handlePickCoverFromLibrary();
            else if (buttonIndex === 2) handlePickCoverFromFiles();
          } else if (buttonIndex === 0) {
            handlePickCoverFromFiles();
          }
        },
      );
      return;
    }

    if (hasImagePicker) {
      showToast({
        type: 'confirmation',
        title: 'Cover image',
        message: 'Choose an option',
        primaryButtonText: 'Camera',
        secondaryButtonText: 'Photos',
        onPrimaryButtonPress: () => {
          hideToast();
          handlePickCoverFromCamera();
        },
        onSecondaryButtonPress: () => {
          hideToast();
          handlePickCoverFromLibrary();
        },
        height: 240,
      });
    } else {
      showToast({
        type: 'confirmation',
        title: 'Cover image',
        message: 'Choose an option',
        primaryButtonText: 'Files',
        secondaryButtonText: 'Cancel',
        onPrimaryButtonPress: () => {
          hideToast();
          handlePickCoverFromFiles();
        },
        height: 200,
      });
    }
  };

  const openAttachmentOptions = () => {
    if (Platform.OS === 'ios') {
      // Build options dynamically depending on availability of image-picker
      const options = hasImagePicker
        ? ['Take Photo', 'Photo Library', 'Files', 'Cancel']
        : ['Files', 'Cancel'];
      const CANCEL_INDEX = options.length - 1;

      ActionSheetIOS.showActionSheetWithOptions(
        { options, cancelButtonIndex: CANCEL_INDEX },
        buttonIndex => {
          if (hasImagePicker) {
            if (buttonIndex === 0) handlePickFromCamera();
            else if (buttonIndex === 1) handlePickFromLibrary();
            else if (buttonIndex === 2) handlePickFromFiles();
          } else {
            if (buttonIndex === 0) handlePickFromFiles();
          }
        },
      );
    } else {
      // Android: build buttons depending on hasImagePicker
      const buttons = hasImagePicker
        ? [
            { text: 'Camera', onPress: handlePickFromCamera },
            { text: 'Photos', onPress: handlePickFromLibrary },
            { text: 'Files', onPress: handlePickFromFiles },
            { text: 'Cancel', style: 'cancel' },
          ]
        : [
            { text: 'Files', onPress: handlePickFromFiles },
            { text: 'Cancel', style: 'cancel' },
          ];

      // Use confirmation toast for Android option selection (limited to two primary choices)
      if (hasImagePicker) {
        showToast({
          type: 'confirmation',
          title: 'Attach',
          message: 'Choose an option',
          primaryButtonText: 'Camera',
          secondaryButtonText: 'Photos',
          onPrimaryButtonPress: () => {
            hideToast();
            handlePickFromCamera();
          },
          onSecondaryButtonPress: () => {
            hideToast();
            handlePickFromLibrary();
          },
          height: 240,
        });
      } else {
        showToast({
          type: 'confirmation',
          title: 'Attach',
          message: 'Choose an option',
          primaryButtonText: 'Files',
          secondaryButtonText: 'Cancel',
          onPrimaryButtonPress: () => {
            hideToast();
            handlePickFromFiles();
          },
          height: 200,
        });
      }
    }
  };

  if (showProfileSkeleton) {
    return <ProfileSetupSkeleton title={t('auth.profileSetup')} t={t} />;
  }

  return (
    <AutoScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardAware={true}
    >
      {/* Header */}
      <UnifiedHeader
        title={t('auth.profileSetup')}
        showBackButton={true}
        backgroundColor={colors.bgCream}
        showBorder={false}
      />

      {/* Cover Image and Profile Avatar */}
      <View style={styles.profileSection}>
        {/* Cover Image */}
        <TouchableOpacity
          onPress={openCoverImageOptions}
          style={styles.coverImage}
        >
          {coverImage?.uri ? (
            <FastImage
              source={{
                uri: coverImage.uri,
                priority: FastImage.priority.high,
              }}
              style={styles.coverImage}
            />
          ) : null}
          <TouchableOpacity
            onPress={openCoverImageOptions}
            style={styles.coverCameraIcon}
          >
            {Camera && (
              <Camera
                {...createIconProps({
                  size: 24,
                  variant: iconDefaults.variant.bold,
                  color: colors.inputText,
                })}
              />
            )}
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Profile Avatar */}
        <TouchableOpacity
          onPress={openProfileImageOptions}
          style={styles.avatar}
        >
          {profileImage?.uri ? (
            <FastImage
              source={{
                uri: profileImage.uri,
                priority: FastImage.priority.high,
              }}
              style={styles.avatarImage}
            />
          ) : null}
          <TouchableOpacity
            onPress={openProfileImageOptions}
            style={styles.avatarCameraIcon}
          >
            {Camera && (
              <Camera
                {...createIconProps({
                  size: 24,
                  variant: iconDefaults.variant.bold,
                  color: colors.inputText,
                })}
              />
            )}
          </TouchableOpacity>
        </TouchableOpacity>
      </View>

      {/* Form Fields */}
      <Dropdown
        placeholder={t('auth.activityType')}
        value={activityType}
        options={activityTypeOptions}
        onSelect={id => setActivityType(id)}
        style={styles.input}
        icon={I3DSquare}
      />

      <Dropdown
        placeholder={t('auth.instruments')}
        value={instruments}
        options={instrumentDropdownOptions}
        onSelect={id => setInstruments(id)}
        style={styles.input}
        icon={Pause}
      />

      <BaseInput
        label={t('auth.bio')}
        value={bio}
        onChangeText={setBio}
        placeholder={t('auth.tellUsAboutYourself')}
        multiline
        numberOfLines={4}
        bigBox
        style={styles.input}
        icon={NoteText}
      />

      <Dropdown
        placeholder={t('auth.city')}
        value={city}
        options={cityDropdownOptions}
        onSelect={id => setCity(id)}
        style={styles.input}
        icon={GlobalSearch}
      />

      <BaseInput
        label={t('auth.email')}
        value={email}
        onChangeText={setEmail}
        placeholder="your@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
        editable={isEditMode}
        style={styles.input}
        icon={Sms}
      />

      <BaseInput
        label={t('auth.phone')}
        value={phone}
        onChangeText={setPhone}
        placeholder="+966 0000-000-000"
        keyboardType="phone-number"
        isPhoneInput
        editable={isEditMode}
        style={styles.input}
      />

      {/* Social Links - multiple inputs */}
      <View style={{ marginBottom: hp(12) }}>
        <Text style={[styles.inputText, { marginBottom: spacing(8) }]}>
          {t('auth.addSocialLinks')}
        </Text>
        {socialLinks.map((link, idx) => (
          <View
            key={`social-${idx}`}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: hp(8),
            }}
          >
            <View style={{ flex: 1, position: 'relative' }}>
              <BaseInput
                value={link}
                onChangeText={value => handleChangeSocialLink(idx, value)}
                placeholder={t('auth.addSocialLinksPlaceholder')}
                style={[
                  styles.input,
                  { marginBottom: 0, paddingRight: wp(44) },
                ]}
                icon={AttachSquare}
              />

              {idx === socialLinks.length - 1 && (
                <TouchableOpacity
                  onPress={handleAddSocialLink}
                  style={styles.plusButtonAbsolute}
                >
                  <Text style={styles.plusText}>+</Text>
                </TouchableOpacity>
              )}
            </View>

            {socialLinks.length > 1 && (
              <TouchableOpacity
                onPress={() => handleRemoveSocialLink(idx)}
                style={{ marginLeft: spacing(8) }}
              >
                <View style={styles.minusButton}>
                  <Text style={styles.minusText}>-</Text>
                </View>
              </TouchableOpacity>
            )}
          </View>
        ))}

        {/* remove the standalone + Add button; adding new inputs is via the + inside the last input */}
      </View>

      <BaseInput
        label={t('auth.previousWork')}
        value={previousWork}
        onChangeText={setPreviousWork}
        placeholder={t('auth.describePreviousWork')}
        multiline
        numberOfLines={4}
        bigBox
        style={styles.input}
        icon={NoteText}
      />

      {/* Upload */}
      <View
        style={[
          styles.uploadBox,
          attachments.length ? styles.uploadBoxExpanded : null,
        ]}
      >
        <View style={styles.uploadRow}>
          <View style={styles.uploadLeft}>
            <GalleryAdd
              {...createIconProps({
                size: iconDefaults.size.medium,
                variant: iconDefaults.variant.bold,
                color: colors.inputText,
              })}
            />
            <Text style={styles.uploadText}>
              {t('provider.addService.attachMedia')}
            </Text>
          </View>
          <TouchableOpacity
            onPress={openAttachmentOptions}
            style={styles.uploadBtnWrapper}
          >
            <Text style={styles.uploadBtn}>
              {t('provider.addService.upload')}
            </Text>
          </TouchableOpacity>
        </View>

        {attachments.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.attachmentsScroll}
          >
            {attachments.map((file, idx) => {
              const name = file.name || (file.uri || '').split('/').pop();
              const isImage =
                (file.type || '').startsWith('image') ||
                /\.(jpe?g|png|gif|webp)$/i.test(name);

              return (
                <View key={`att-${idx}`} style={styles.attachmentItem}>
                  {isImage ? (
                    <FastImage
                      source={{
                        uri: file.uri,
                        priority: FastImage.priority.normal,
                      }}
                      style={styles.attachmentThumb}
                    />
                  ) : (
                    <View style={styles.attachmentThumbPlaceholder}>
                      <Text style={styles.attachmentPlaceholderText}>
                        {t('common.file')}
                      </Text>
                    </View>
                  )}

                  <Text style={styles.attachmentLabel} numberOfLines={1}>
                    {name}
                  </Text>

                  <TouchableOpacity
                    onPress={() => handleRemoveAttachment(idx)}
                    style={styles.attachmentRemove}
                  >
                    <Text style={[typography.semibold, { color: colors.secondary }]}>
                      {t('common.delete')}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </ScrollView>
        )}
      </View>

      {/* Button */}
      <PrimaryButton
        title={t('auth.saveChanges')}
        onPress={handleConfirm}
        loading={isSavingProviderDetails || isSubscribing}
      />
    </AutoScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },



  content: {
    paddingHorizontal: spacing(24),
    paddingBottom: hp(100),
  },

  profileSection: {
    height: 241,
    alignItems: 'center',
    marginBottom: hp(15),
    position: 'relative',
    width: 430,
    alignSelf: 'center',
  },

  coverImage: {
    width: 430,
    height: 181,
    backgroundColor: colors.inputBackground,
    position: 'absolute',
    top: 0,
    left: 0,
    overflow: 'hidden',
  },

  coverCameraIcon: {
    position: 'absolute',
    top: 60,
    left: 203,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },

  avatar: {
    width: 121,
    height: 121,
    borderRadius: 60.5,
    backgroundColor: colors.inputBackground,
    borderWidth: 1,
    borderColor: colors.inputText,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'absolute',
    top: 120,
    left: 155,
    zIndex: 3,
  },

  avatarImage: {
    width: '100%',
    height: '100%',
  },

  avatarCameraIcon: {
    position: 'absolute',
    top: 49,
    left: 49,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 4,
  },

  cameraIcon: {
    fontSize: fontSize(24),
  },

  input: {
    height: hp(50),
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    justifyContent: 'center',
    paddingHorizontal: spacing(12),
    marginBottom: hp(14),
  },

  textArea: {
    height: hp(120),
    justifyContent: 'flex-start',
    paddingTop: spacing(10),
  },

  inputText: {
    fontSize: fontSize(14),
    color: colors.inputText,
    fontFamily: FontFamily.regular,
  },

  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    paddingHorizontal: spacing(12),
    height: hp(50),
    marginBottom: hp(14),
  },

  countryCode: {
    marginRight: spacing(10),
    color: colors.inputText,
    fontSize: fontSize(14),
  },

  phoneInput: {
    flex: 1,
    color: colors.inputText,
  },

  uploadBox: {
    // auto-sizing box to hold upload row and optional attachments
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    paddingHorizontal: spacing(12),
    paddingVertical: spacing(10),
    marginBottom: hp(20),
  },
  uploadBoxExpanded: {
    // slightly taller when attachments present
    paddingBottom: spacing(12),
  },
  uploadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  uploadLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(8),
  },

  attachmentsScroll: {
    paddingTop: spacing(12),
    paddingBottom: spacing(6),
    paddingLeft: spacing(4),
  },

  attachmentItem: {
    width: wp(120),
    marginRight: spacing(12),
    alignItems: 'center',
  },

  attachmentThumb: {
    width: wp(100),
    height: wp(70),
    borderRadius: borderRadius(8),
    backgroundColor: '#ddd',
    marginBottom: spacing(6),
  },

  attachmentThumbPlaceholder: {
    width: wp(100),
    height: wp(70),
    borderRadius: borderRadius(8),
    backgroundColor: colors.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing(6),
  },

  attachmentPlaceholderText: {
    color: colors.inputText,
    fontSize: fontSize(12),
    fontFamily: 'Montserrat',
  },

  attachmentLabel: {
    width: wp(100),
    color: colors.inputText,
    fontSize: fontSize(12),
    textAlign: 'center',
  },

  attachmentRemove: {
    marginTop: spacing(6),
  },

  uploadBtn: {
    ...typography.label,
    color: colors.inputText,
    textDecorationLine: 'underline',
  },

  uploadBtnWrapper: {
    paddingHorizontal: spacing(8),
    paddingVertical: spacing(6),
  },

  plusButton: {
    width: wp(26),
    height: wp(26),
    justifyContent: 'center',
    alignItems: 'center',
  },

  plusButtonAbsolute: {
    position: 'absolute',
    right: wp(12),
    top: (hp(50) - wp(26)) / 2,
    width: wp(26),
    height: wp(26),
    justifyContent: 'center',
    alignItems: 'center',
  },

  plusText: {
    ...typography.semibold,
    color: colors.inputText,
    fontSize: fontSize(16),
    lineHeight: fontSize(16),
  },

  minusButton: {
    width: wp(26),
    height: wp(26),
    borderWidth: 1.5,
    borderColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: 'transparent',
  },

  minusText: {
    color: colors.secondary,
    fontSize: fontSize(16),
    fontWeight: '600',
    lineHeight: fontSize(16),
  },

  button: {
    height: hp(50),
    backgroundColor: colors.secondary,
    borderRadius: borderRadius(15),
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    ...typography.button,
    color: colors.white,
  },

  skeletonBlock: {
    backgroundColor: 'rgba(239, 228, 204, 0.34)',
    borderRadius: borderRadius(12),
  },

  skeletonAvatar: {
    width: wp(120),
    height: wp(120),
    borderRadius: wp(60),
    borderWidth: 1,
    borderColor: 'rgba(32, 67, 66, 0.13)',
  },
  skeletonInputShell: {
    height: hp(50),
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    justifyContent: 'center',
    paddingHorizontal: spacing(12),
    marginBottom: hp(14),
  },
  skeletonInputText: {
    width: '46%',
    height: hp(12),
  },
  skeletonStaticInputText: {
    ...typography.bodySmall,
    color: colors.inputText,
  },
  skeletonTextAreaShell: {
    minHeight: hp(110),
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    paddingHorizontal: spacing(12),
    paddingTop: spacing(12),
    marginBottom: hp(14),
  },
  skeletonTextAreaLine: {
    width: '92%',
    height: hp(12),
    marginTop: hp(10),
  },
  skeletonTextAreaLineShort: {
    width: '68%',
    height: hp(12),
    marginTop: hp(8),
  },
  skeletonFieldNoMargin: {
    flex: 1,
    marginBottom: 0,
  },
  skeletonSocialSection: {
    marginBottom: hp(14),
  },
  skeletonSocialLabel: {
    width: wp(120),
    height: hp(12),
    marginBottom: hp(10),
  },
  skeletonSocialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(8),
  },
  skeletonPlusButton: {
    width: wp(26),
    height: wp(26),
    borderRadius: borderRadius(4),
  },
  skeletonPlusButtonStatic: {
    width: wp(26),
    height: wp(26),
    borderRadius: borderRadius(4),
    borderWidth: 1,
    borderColor: colors.inputText,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skeletonPlusText: {
    ...typography.medium,
    color: colors.inputText,
  },
  skeletonUploadBox: {
    height: hp(58),
    borderRadius: borderRadius(8),
    marginBottom: hp(20),
    paddingHorizontal: spacing(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.inputBackground,
  },
  skeletonUploadLabel: {
    width: wp(150),
    height: hp(12),
  },
  skeletonUploadBtn: {
    width: wp(70),
    height: hp(12),
  },
  skeletonUploadBtnText: {
    ...typography.medium,
    color: colors.inputText,
    textDecorationLine: 'underline',
  },
  skeletonPrimaryButton: {
    height: hp(50),
    borderRadius: borderRadius(15),
    backgroundColor: 'rgba(134, 27, 33, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  skeletonPrimaryButtonText: {
    ...typography.medium,
    color: colors.white,
  },
});

export default ProfileSetupScreen;
