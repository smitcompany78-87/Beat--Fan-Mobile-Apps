/**
 * Navigation Configuration
 * Main navigation setup for the app
 */

import React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';

import WelcomeScreen from '../screens/Auth/WelcomeScreen/WelcomeScreen';
import LoginScreen from '../screens/Auth/login/LoginScreen';
import CreateAccountScreen from '../screens/Auth/registration/CreateAccountScreen';
import OTPVerificationScreen from '../screens/Auth/registration/OTPVerificationScreen';
import SuccessScreen from '../screens/Auth/registration/SuccessScreen';
import ProviderTypeScreen from '../screens/Auth/registration/ProviderTypeScreen';
import SubscriptionScreen from '../screens/Auth/registration/SubscriptionScreen';
import ProfileSetupScreen from '../screens/Auth/registration/ProfileSetupScreen';
import BrowseScreen from '../screens/Provider/Browse/BrowseScreen';
import ProviderProfileDetailsScreen from '../screens/Provider/Browse/ProviderProfileDetailsScreen';
import ProviderServicesScreen from '../screens/Provider/Services/ServicesScreen';
import EditServiceScreen from '../screens/Provider/Services/EditServiceScreen';
import AddServiceScreen from '../screens/Provider/Services/AddServiceScreen';
import ProviderServiceDetailScreen from '../screens/Provider/ServiceDetailScreen';
import ProviderNotificationScreen from '../screens/Provider/Notification/ProviderNotificationScreen';
import ForgotPasswordScreen from '../screens/Auth/forgotPassword/ForgotPasswordScreen';
import ResetPasswordScreen from '../screens/Auth/forgotPassword/ResetPasswordScreen';

import HomeScreen from '../screens/Customer/Home/HomeScreen';
import EventsScreen from '../screens/Shared/Events/EventsScreen';
import EventsFilterScreen from '../screens/Shared/Events/EventsFilterScreen';
import EventDetailScreen from '../screens/Shared/Events/EventDetailScreen';

import ServicesScreen from '../screens/Shared/Services/ServicesScreen';
import ServicesFilterScreen from '../screens/Shared/Services/ServicesFilterScreen';
import ServiceDetailScreen from '../screens/Shared/Services/ServiceDetailScreen';

import SelectTicketScreen from '../screens/Customer/Tickets/SelectTicketScreen';
import PaymentScreen from '../screens/Customer/Tickets/PaymentScreen';
import AddNewCardScreen from '../screens/Customer/Tickets/AddNewCardScreen';
import OrderSummaryScreen from '../screens/Customer/Tickets/OrderSummaryScreen';
import TicketScreen from '../screens/Customer/Tickets/TicketScreen';
import TicketDetailScreen from '../screens/Customer/Tickets/TicketDetailScreen';
import SearchScreen from '../screens/Customer/Search/SearchScreen';

import ProfileScreen from '../screens/Shared/Profile/ProfileScreen';
import ProfileEditScreen from '../screens/Shared/Profile/ProfileEditScreen';
import ChangePasswordScreen from '../screens/Shared/Profile/ChangePasswordScreen';
import FavouritesScreen from '../screens/Shared/Profile/FavouritesScreen';
import TermsAndConditionsScreen from '../screens/Shared/Profile/TermsAndConditionsScreen';
import NotificationScreen from '../screens/Shared/Profile/NotificationScreen';

import CurvedTabBar from '../components/layout/CurvedTabBar';
import SettingsScreen from '../screens/Provider/Settings/SettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Placeholder for missing provider screens
const PlaceholderScreen = ({ name }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>{name}</Text>
  </View>
);
const ManageEventsScreen = () => <PlaceholderScreen name="Manage Events" />;

// Custom Tab Bar for Main Navigation
const CustomTabBar = props => (
  <CurvedTabBar
    {...props}
    state={props.state}
    navigation={props.navigation}
    userType="customer"
  />
);

// --- AUTH NAVIGATOR ---
const AuthNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="SignUp" component={CreateAccountScreen} />
      <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
      <Stack.Screen name="Success" component={SuccessScreen} />
      <Stack.Screen name="ProviderType" component={ProviderTypeScreen} />
      <Stack.Screen name="Subscription" component={SubscriptionScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
      <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
      <Stack.Screen name="TermsAndConditions" component={TermsAndConditionsScreen} />
    </Stack.Navigator>
  );
};

// --- CUSTOMER NAVIGATOR ---
const CustomerTab = () => {
  return (
    <Tab.Navigator
      tabBar={CustomTabBar}
      screenOptions={{
        headerShown: false,
        lazy: true,
        freezeOnBlur: true,
      }}
      initialRouteName="home"
    >
      <Tab.Screen name="events" component={EventsScreen} />
      <Tab.Screen name="services" component={ServicesScreen} />
      <Tab.Screen name="home" component={HomeScreen} />
      <Tab.Screen name="tickets" component={TicketScreen} />
      <Tab.Screen name="search" component={SearchScreen} />
    </Tab.Navigator>
  );
};

const CustomerNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={CustomerTab} />
      <Stack.Screen name="EventDetail" component={EventDetailScreen} />
      <Stack.Screen name="EventsFilter" component={EventsFilterScreen} />
      <Stack.Screen name="ServicesFilter" component={ServicesFilterScreen} />
      <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} />
      <Stack.Screen name="SelectTicket" component={SelectTicketScreen} />
      <Stack.Screen name="Payment" component={PaymentScreen} />
      <Stack.Screen name="AddNewCard" component={AddNewCardScreen} />
      <Stack.Screen name="OrderSummary" component={OrderSummaryScreen} />
      <Stack.Screen name="TicketDetail" component={TicketDetailScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="ProfileEdit" component={ProfileEditScreen} />
      <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
      <Stack.Screen name="Favourites" component={FavouritesScreen} />
      <Stack.Screen
        name="TermsAndConditions"
        component={TermsAndConditionsScreen}
      />
      <Stack.Screen name="Notification" component={NotificationScreen} />
      <Stack.Screen name="Success" component={SuccessScreen} />
    </Stack.Navigator>
  );
};

// --- PROVIDER NAVIGATOR ---
const ProviderTab = () => {
  return (
    <Tab.Navigator
      tabBar={props => <CurvedTabBar {...props} userType="provider" />}
      screenOptions={{
        headerShown: false,
        lazy: true,
        freezeOnBlur: true,
      }}
      initialRouteName="browse"
    >
      <Tab.Screen
        name="profile"
        component={ProfileSetupScreen}
        initialParams={{ isEditMode: true }}
      />
      <Tab.Screen name="manage_services" component={ProviderServicesScreen} />
      <Tab.Screen name="browse" component={BrowseScreen} />
      <Tab.Screen name="notification" component={ProviderNotificationScreen} />
      <Tab.Screen name="dashboard" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

const ProviderNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={ProviderTab} />
      <Stack.Screen name="EventDetail" component={EventDetailScreen} />
      <Stack.Screen
        name="ServiceDetail"
        component={ProviderServiceDetailScreen}
      />
      <Stack.Screen
        name="ProviderProfileDetails"
        component={ProviderProfileDetailsScreen}
      />
      <Stack.Screen name="ProfileEdit" component={ProfileEditScreen} />
      <Stack.Screen name="Success" component={SuccessScreen} />
      <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
      <Stack.Screen
        name="TermsAndConditions"
        component={TermsAndConditionsScreen}
      />
      <Stack.Screen name="Notification" component={NotificationScreen} />
      <Stack.Screen name="EditService" component={EditServiceScreen} />
      <Stack.Screen name="AddService" component={AddServiceScreen} />
      <Stack.Screen name="Subscription" component={SubscriptionScreen} />
    </Stack.Navigator>
  );
};

// --- ROOT APP NAVIGATOR ---
const AppNavigator = () => {
  // Use AuthContext to get login state and user details
  const { isAuthenticated, user, isLoading, pendingRegistration } = useAuth();
  const navigationRef = React.useRef(null);

  // Handle pending registration navigation
  // Keep the effect above any early returns so hooks order stays stable.
  React.useEffect(() => {
    // If we're still loading auth state, don't attempt navigation yet.
    if (isLoading) return;

    if (pendingRegistration && navigationRef.current) {
      const { currentScreen, registrationData, providerType, subscription } =
        pendingRegistration;
      console.log(
        '🔄 Navigating to pending registration screen:',
        currentScreen,
      );

      // Navigate to the appropriate screen based on pending state
      if (currentScreen === 'ProviderType' && registrationData) {
        navigationRef.current.reset({
          index: 0,
          routes: [{ name: 'ProviderType', params: { registrationData } }],
        });
      } else if (currentScreen === 'ProviderTypeRecovery') {
        navigationRef.current.reset({
          index: 0,
          routes: [
            {
              name: 'ProviderType',
              params: {
                registrationData,
                providerType,
                isRecoveryMode: true,
              },
            },
          ],
        });
      } else if (
        currentScreen === 'Subscription' &&
        providerType &&
        registrationData
      ) {
        navigationRef.current.reset({
          index: 0,
          routes: [
            {
              name: 'Subscription',
              params: { providerType, registrationData },
            },
          ],
        });
      } else if (currentScreen === 'SubscriptionRecovery' && providerType) {
        navigationRef.current.reset({
          index: 0,
          routes: [
            {
              name: 'Subscription',
              params: {
                registrationData,
                providerType,
                isRecoveryMode: true,
              },
            },
          ],
        });
      } else if (currentScreen === 'SubscriptionOnboardingRecovery') {
        navigationRef.current.reset({
          index: 0,
          routes: [
            {
              name: 'Subscription',
              params: {
                registrationData,
                providerType,
                isOnboardingRecovery: true,
              },
            },
          ],
        });
      } else if (currentScreen === 'ProfileSetup') {
        navigationRef.current.reset({
          index: 0,
          routes: [
            {
              name: 'ProfileSetup',
              params: {
                isEditMode: false,
                registrationData,
                providerType,
                subscription,
              },
            },
          ],
        });
      }
    }
  }, [pendingRegistration, isLoading]);

  // While checking auth / fetching profile, keep native splash or blank screen
  if (isLoading) return null;

  // Default to customer if role isn't explicitly 'provider'
  const isProvider = user?.role === 'provider';

  return (
    <NavigationContainer ref={navigationRef}>
      {!isAuthenticated || pendingRegistration ? (
        <AuthNavigator />
      ) : isProvider ? (
        <ProviderNavigator />
      ) : (
        <CustomerNavigator />
      )}
    </NavigationContainer>
  );
};

export default AppNavigator;
