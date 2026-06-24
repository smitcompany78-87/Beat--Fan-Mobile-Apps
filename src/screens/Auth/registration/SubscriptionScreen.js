/**
 * Subscription Screen
 * Screen for selecting subscription plans based on provider type
 */

import React, { useState, useLayoutEffect, useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useToast } from '../../../hooks/useToast';
import { useNavigation, useRoute } from '@react-navigation/native';
import { colors } from '../../../theme';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import SubscriptionCard from '../../../components/ui/SubscriptionCard';
import { useTranslation } from '../../../hooks/useTranslation';
import {
  clearRegistrationState,
  setRegistrationState,
} from '../../../utils/storage';
import { useGetAllSubscriptionPlansQuery } from '../../../features/subscription/subscriptionApi';
import { useSubscribeMutation } from '../../../features/subscription/subscriptionApi';
import { useAuth } from '../../../context/AuthContext';

const SubscriptionCardSkeleton = () => (
  <View style={styles.cardSkeleton}>
    <View style={[styles.skeletonBlock, styles.skeletonTitle]} />
    <View style={styles.skeletonPriceRow}>
      <View style={[styles.skeletonBlock, styles.skeletonPrice]} />
      <View style={[styles.skeletonBlock, styles.skeletonPeriod]} />
    </View>
    <View style={[styles.skeletonBlock, styles.skeletonFeature]} />
    <View style={styles.skeletonDivider} />
    <View style={[styles.skeletonBlock, styles.skeletonButton]} />
  </View>
);

const SubscriptionScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const { showToast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user, updateUser, setPendingRegistration } = useAuth();

  // Get provider type and registration data from route params
  const isUpdateMode = route.params?.isUpdateMode === true;
  const providerType = route.params?.providerType || user?.role || user?.provider_type || user?.type || '';
  const registrationData = route.params?.registrationData;
  const isRecoveryMode = route.params?.isRecoveryMode === true;
  const isOnboardingRecovery = route.params?.isOnboardingRecovery === true;
  const {
    data: plansResponse,
    isLoading: isPlansLoading,
    error: plansError,
  } = useGetAllSubscriptionPlansQuery();
  const [subscribe] = useSubscribeMutation();

  // Save registration state when component mounts or params change
  useEffect(() => {
    if (isUpdateMode) return;

    if (isRecoveryMode && providerType) {
      setRegistrationState({
        currentScreen: 'SubscriptionRecovery',
        registrationData,
        providerType,
      });
    } else if (isOnboardingRecovery && providerType) {
      setRegistrationState({
        currentScreen: 'SubscriptionOnboardingRecovery',
        registrationData,
        providerType,
      });
    } else if (providerType && registrationData) {
      setRegistrationState({
        currentScreen: 'Subscription',
        registrationData,
        providerType,
      });
    }
  }, [isOnboardingRecovery, isRecoveryMode, providerType, registrationData, isUpdateMode]);

  const rawPlans = plansResponse?.data || plansResponse || [];
  const plans = Array.isArray(rawPlans)
    ? rawPlans
    : Array.isArray(rawPlans?.plans)
    ? rawPlans.plans
    : [];

  const normalizedPlans = plans.map(plan => ({
    id: plan.id || plan.plan_id,
    title: plan.name || plan.title || 'Plan',
    price:
      plan.price != null
        ? `$${plan.price}`
        : plan.amount != null
        ? `$${plan.amount}`
        : '',
    period:
      plan.type === 'monthly'
        ? 'Per month'
        : plan.type === 'yearly'
        ? 'Per year'
        : plan.type || plan.period || plan.duration || '',
    features: Array.isArray(plan.features)
      ? plan.features.join(', ')
      : plan.detail || plan.features || plan.description || '',
    buttonText: 'Subscribe Now',
    providerTypes: plan.provider_types || plan.providerTypes || null,
  }));

  const filteredPlans = normalizedPlans.filter(plan => {
    if (!providerType || !Array.isArray(plan.providerTypes)) return true;
    return plan.providerTypes.includes(providerType);
  });

  useLayoutEffect(() => {
    // Set header with no back button since this is part of initial flow
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  const handleSubscribe = async planId => {
    try {
      console.log('Starting subscription process for plan:', planId);
      console.log('Current state - isRecoveryMode:', isRecoveryMode, 'isOnboardingRecovery:', isOnboardingRecovery, 'registrationData:', registrationData, 'isUpdateMode:', isUpdateMode);
  
      // Check if we're in recovery mode or have registration data, or updating
      if (!isRecoveryMode && !isOnboardingRecovery && !registrationData && !isUpdateMode) {
        console.log('Missing registration data - redirecting to registration');
        console.log('Current navigation state:', navigation.getState());
  
        showToast({
          type: 'custom',
          title: 'Registration Required',
          message: 'Please complete your registration before subscribing',
        });
  
        // Navigate to profile setup screen for registration
        console.log('Navigating to ProfileSetup screen for registration');
        navigation.navigate('ProfileSetup', {
          providerType: providerType,
          isEditMode: false,
        });
        return;
      }
  
      console.log('Proceeding with subscription process');
      setLoading(true);
      setSelectedPlan(planId);
  
      console.log('Calling subscribe API with planId:', planId);
      const response = await subscribe({ planId }).unwrap();
      console.log('Subscribe API response:', response);
      console.log('API response details - status:', response.status, 'message:', response.message);
  
      // Show toast based on API response
      showToast({
        type: 'custom',
        title: response.status === 'success' ? 'Subscription Successful' : 'Subscription Error',
        message: response.message || 'Subscription processed',
      });

      if (isUpdateMode) {
        console.log('Handling update settings subscription');
        if (user) {
          await updateUser({
            ...user,
            subscription: planId,
            subscription_plan: planId,
          });
        }
        navigation.goBack();
        return;
      }
  
      if (isRecoveryMode) {
        console.log('Handling recovery mode subscription');
        console.log('Current user data before update:', user);
  
        await clearRegistrationState();
        console.log('Registration state cleared');
  
        setPendingRegistration(null);
        console.log('Pending registration set to null');
  
        await updateUser({
          ...user,
          subscription: planId,
          subscription_plan: planId,
        });
        console.log('User updated with new subscription:', planId);
        return;
      }
  
      if (isOnboardingRecovery) {
        console.log('Handling onboarding recovery subscription');
        console.log('Current registration state:', {
          currentScreen: 'ProfileSetup',
          registrationData,
          providerType,
          subscription: planId,
        });
  
        setRegistrationState({
          currentScreen: 'ProfileSetup',
          registrationData,
          providerType,
          subscription: planId,
        });
  
        console.log('Navigating to ProfileSetup screen with recovery data');
        navigation.navigate('ProfileSetup', {
          registrationData,
          providerType,
          subscription: planId,
          isEditMode: false,
        });
        return;
      }
  
      console.log('Updating registration state with subscription');
      console.log('New registration state:', {
        currentScreen: 'ProfileSetup',
        registrationData,
        providerType,
        subscription: planId,
      });
  
      // Update registration state with subscription
      setRegistrationState({
        currentScreen: 'ProfileSetup',
        registrationData,
        providerType,
        subscription: planId,
      });
  
      // Navigate to ProfileSetupScreen with provider type, subscription, and registration data
      console.log('Navigating to ProfileSetup screen with subscription data');
      console.log('Navigation parameters:', {
        providerType: providerType,
        subscription: planId,
        registrationData,
      });
  
      navigation.navigate('ProfileSetup', {
        providerType: providerType,
        subscription: planId,
        registrationData,
      });
    } catch (error) {
      console.error('Subscription error:', error);
      console.error('Error details:', {
        message: error.message,
        data: error.data,
        stack: error.stack
      });
  
      showToast({
        type: 'custom',
        title: 'Subscription Error',
        message: error?.data?.message || error?.message || 'Unable to continue',
      });
    } finally {
      console.log('Subscription process completed');
      console.log('Final state - loading:', false, 'selectedPlan:', null);
  
      setLoading(false);
      setSelectedPlan(null);
    }
  };

  return (
    <View style={styles.container}>
      {/* Fixed Header */}
      <UnifiedHeader
        title={t('auth.chooseSubscription')}
        showBackButton={true}
        backgroundColor={colors.bgCream}
      />

      {/* Scrollable Content */}
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        {isPlansLoading ? (
          <>
            <SubscriptionCardSkeleton />
            <SubscriptionCardSkeleton />
            <SubscriptionCardSkeleton />
          </>
        ) : plansError ? (
          <Text style={styles.stateText}>
            {plansError?.data?.message ||
              plansError?.message ||
              'Failed to load subscription plans'}
          </Text>
        ) : filteredPlans.length === 0 ? (
          <Text style={styles.stateText}>{t('emptyState.subscriptions')}</Text>
        ) : (
          filteredPlans.map(plan => (
            <SubscriptionCard
              key={String(plan.id)}
              title={plan.title}
              price={plan.price}
              period={plan.period}
              features={plan.features}
              buttonText={plan.buttonText}
              onPress={() => {
                console.log('Subscribe button pressed for plan:', plan.id);
                handleSubscribe(plan.id);
              }}
              disabled={loading || !plan.id}
              loading={loading && selectedPlan === plan.id}
              style={styles.card}
            />
          ))
        )}
      </AutoScrollView>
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
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
  },
  card: {
    maxWidth: 382,
    alignSelf: 'center',
  },
  cardSkeleton: {
    width: '100%',
    maxWidth: 382,
    alignSelf: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
  },
  skeletonBlock: {
    backgroundColor: 'rgba(239, 228, 204, 0.22)',
    borderRadius: 12,
  },
  skeletonTitle: {
    width: '34%',
    height: 18,
    marginBottom: 12,
  },
  skeletonPriceRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  skeletonPrice: {
    width: 112,
    height: 52,
    borderRadius: 18,
    marginRight: 12,
  },
  skeletonPeriod: {
    width: 88,
    height: 18,
    marginBottom: 8,
  },
  skeletonFeature: {
    width: '62%',
    height: 18,
    marginBottom: 16,
  },
  skeletonDivider: {
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(239, 228, 204, 0.35)',
    marginBottom: 20,
  },
  skeletonButton: {
    width: '100%',
    height: 50,
    borderRadius: 15,
    backgroundColor: 'rgba(134, 27, 33, 0.35)',
  },
  stateText: {
    color: colors.inputText,
    textAlign: 'center',
    marginTop: 24,
  },
});

export default SubscriptionScreen;
