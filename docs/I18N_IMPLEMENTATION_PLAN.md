# Multi-Language (i18n) Implementation Plan

## Overview

This document outlines the complete implementation plan for adding multi-language support (English & Arabic) to the Beat Fan Mobile App.

---

## Current State Analysis

### What Exists

- **No i18n library** - Currently no internationalization support
- **Hardcoded strings** - All text is hardcoded in components (~150+ strings)
- **LanguageBottomSheet** - Exists but doesn't actually change language
- **AsyncStorage** - Already installed, can persist language preference
- **Context system** - `AppContext` and `AuthContext` patterns exist

### Files with Hardcoded Text

| Category      | Files                                                                                      | String Count (approx) |
| ------------- | ------------------------------------------------------------------------------------------ | --------------------- |
| Auth Screens  | `LoginScreen.js`, `CreateAccountScreen.js`, `ForgotPasswordScreen.js`, `WelcomeScreen.jsx` | ~30 strings           |
| Main Screens  | `HomeScreen.js`, `ProfileScreen.js`, `EventDetailScreen.js`, etc.                          | ~50 strings           |
| Bottom Sheets | `LanguageBottomSheet.js`, `ContactUsBottomSheet.js`, `FilterBottomSheet.js`, etc.          | ~30 strings           |
| UI Components | `Toast.js`, `Buttons.js`, `Header.js`, etc.                                                | ~25 strings           |
| Navigation    | Tab labels, screen titles                                                                  | ~15 strings           |

---

## Implementation Architecture

### Directory Structure

```
src/
├── i18n/
│   ├── index.js              # i18n configuration & setup
│   ├── I18nProvider.jsx       # Context provider component
│   └── locales/
│       ├── en.json            # English translations
│       └── ar.json            # Arabic translations
├── hooks/
│   └── useTranslation.js      # Custom hook for translations
└── context/
    └── LanguageContext.js     # Language state management
```

---

## Phase 1: Infrastructure Setup

### 1.1 Install Dependencies

**Command:**

```bash
npm install i18next react-i18next
```

### 1.2 Create Files

#### `src/i18n/locales/en.json`

```json
{
  "common": {
    "login": "Log In",
    "signup": "Sign Up",
    "cancel": "Cancel",
    "confirm": "Confirm",
    "continue": "Continue",
    "submit": "Submit",
    "save": "Save",
    "edit": "Edit",
    "delete": "Delete",
    "back": "Back",
    "next": "Next",
    "skip": "Skip",
    "done": "Done",
    "loading": "Loading...",
    "success": "Success",
    "error": "Error",
    "yes": "Yes",
    "no": "No",
    "guest": "Continue as Guest"
  },
  "auth": {
    "welcomeBack": "Welcome Back!",
    "welcomeMessage": "Welcome back to Beat Fan and never miss an event.",
    "createAccount": "Create Account",
    "createAccountMessage": "Join Beat Fan and never miss an event.",
    "forgetPassword": "Forget Password",
    "forgotPassword": "Forgot Password",
    "sendCode": "Send Code",
    "fullName": "Full Name",
    "email": "Email",
    "phone": "Phone Number",
    "password": "Password",
    "confirmPassword": "Confirm Password",
    "termsAgree": "I Agree to",
    "termsConditions": "(Terms and Conditions)",
    "noAccount": "Don't have an account?",
    "haveAccount": "Already have an account?",
    "signUpGoogle": "Sign Up with Google",
    "loginGoogle": "Log In with Google",
    "accountCreated": "Account Created",
    "accountCreatedMessage": "Your account has been created successfully.",
    "loginSuccess": "Login Successful",
    "loginSuccessMessage": "You're logged in successfully.",
    "resetLinkSent": "Reset Link Sent",
    "resetLinkSentMessage": "Reset link sent on your number."
  },
  "welcome": {
    "language": "English",
    "customer": "Customer",
    "provider": "Provider"
  },
  "home": {
    "featuredEvents": "Featured Events",
    "musicServices": "Music & Services",
    "viewAll": "View All"
  },
  "profile": {
    "title": "Profile",
    "language": "Language",
    "favourites": "Favourites",
    "termsConditions": "Terms & Conditions",
    "shareApp": "Share App",
    "contactUs": "Contact Us",
    "socialMedia": "Social Media",
    "logout": "Logout",
    "deleteAccount": "Delete Account",
    "logoutConfirm": "Are you sure you want to logout account?",
    "deleteAccountConfirm": "Are you sure you want to Delete your Account Permanently?",
    "deleteAccountMessage": "After 14 days, your account will be permanently deleted. This action is irreversible. All your data, activity, and account information will be removed and cannot be recovered. Are you absolutely sure you want to continue?",
    "customer": "Customer"
  },
  "events": {
    "buyTicket": "Buy Ticket",
    "viewDetails": "View Details",
    "priceFrom": "Starting from"
  },
  "tickets": {
    "title": "Tickets",
    "noTickets": "No tickets yet"
  },
  "search": {
    "title": "Search",
    "placeholder": "Search events, artists..."
  },
  "navigation": {
    "home": "Home",
    "events": "Events",
    "tickets": "Tickets",
    "services": "Services",
    "profile": "Profile"
  },
  "toast": {
    "accountCreated": "Account Created",
    "accountCreatedMessage": "Your account has been created successfully.",
    "loginSuccess": "Login Successful",
    "loginSuccessMessage": "You're logged in successfully.",
    "resetLinkSent": "Reset Link Sent",
    "resetLinkSentMessage": "Reset link sent on your number."
  }
}
```

#### `src/i18n/locales/ar.json`

```json
{
  "common": {
    "login": "تسجيل الدخول",
    "signup": "إنشاء حساب",
    "cancel": "إلغاء",
    "confirm": "تأكيد",
    "continue": "متابعة",
    "submit": "إرسال",
    "save": "حفظ",
    "edit": "تعديل",
    "delete": "حذف",
    "back": "رجوع",
    "next": "التالي",
    "skip": "تخطي",
    "done": "تم",
    "loading": "جاري التحميل...",
    "success": "نجاح",
    "error": "خطأ",
    "yes": "نعم",
    "no": "لا",
    "guest": "المتابعة كضيف"
  },
  "auth": {
    "welcomeBack": "!مرحبا بعودتك",
    "welcomeMessage": "مرحبا بعودتك إلى Beat Fan ولا تفوت أي حدث.",
    "createAccount": "إنشاء حساب",
    "createAccountMessage": "انضم إلى Beat Fan ولا تفوت أي حدث.",
    "forgetPassword": "نسيت كلمة المرور",
    "forgotPassword": "نسيت كلمة المرور",
    "sendCode": "إرسال الرمز",
    "fullName": "الاسم الكامل",
    "email": "البريد الإلكتروني",
    "phone": "رقم الهاتف",
    "password": "كلمة المرور",
    "confirmPassword": "تأكيد كلمة المرور",
    "termsAgree": "أوافق على",
    "termsConditions": "(الشروط والأحكام)",
    "noAccount": "ليس لديك حساب؟",
    "haveAccount": "لديك حساب بالفعل؟",
    "signUpGoogle": "التسجيل باستخدام Google",
    "loginGoogle": "تسجيل الدخول باستخدام Google",
    "accountCreated": "تم إنشاء الحساب",
    "accountCreatedMessage": "تم إنشاء حسابك بنجاح.",
    "loginSuccess": "تم تسجيل الدخول بنجاح",
    "loginSuccessMessage": "تم تسجيل دخولك بنجاح.",
    "resetLinkSent": "تم إرسال رابط إعادة التعيين",
    "resetLinkSentMessage": "تم إرسال رابط إعادة التعيين إلى رقم هاتفك."
  },
  "welcome": {
    "language": "العربية",
    "customer": "عميل",
    "provider": "مزود خدمة"
  },
  "home": {
    "featuredEvents": "الأحداث المميزة",
    "musicServices": "الموسيقى والخدمات",
    "viewAll": "عرض الكل"
  },
  "profile": {
    "title": "الملف الشخصي",
    "language": "اللغة",
    "favourites": "المفضلة",
    "termsConditions": "الشروط والأحكام",
    "shareApp": "مشاركة التطبيق",
    "contactUs": "اتصل بنا",
    "socialMedia": "وسائل التواصل الاجتماعي",
    "logout": "تسجيل الخروج",
    "deleteAccount": "حذف الحساب",
    "logoutConfirm": "هل أنت متأكد أنك تريد تسجيل الخروج؟",
    "deleteAccountConfirm": "هل أنت متأكد أنك تريد حذف حسابك نهائياً؟",
    "deleteAccountMessage": "بعد 14 يوماً، سيتم حذف حسابك نهائياً. هذا الإجراء لا رجعة فيه. سيتم إزالة جميع بياناتك وأنشطتك ومعلومات حسابك ولن يمكن استردادها. هل أنت متأكد تماماً أنك تريد المتابعة؟",
    "customer": "عميل"
  },
  "events": {
    "buyTicket": "شراء تذكرة",
    "viewDetails": "عرض التفاصيل",
    "priceFrom": "تبدأ من"
  },
  "tickets": {
    "title": "التذاكر",
    "noTickets": "لا توجد تذاكر بعد"
  },
  "search": {
    "title": "البحث",
    "placeholder": "ابحث عن الأحداث والفنانين..."
  },
  "navigation": {
    "home": "الرئيسية",
    "events": "الأحداث",
    "tickets": "التذاكر",
    "services": "الخدمات",
    "profile": "الملف الشخصي"
  },
  "toast": {
    "accountCreated": "تم إنشاء الحساب",
    "accountCreatedMessage": "تم إنشاء حسابك بنجاح.",
    "loginSuccess": "تم تسجيل الدخول بنجاح",
    "loginSuccessMessage": "تم تسجيل دخولك بنجاح.",
    "resetLinkSent": "تم إرسال رابط إعادة التعيين",
    "resetLinkSentMessage": "تم إرسال رابط إعادة التعيين إلى رقم هاتفك."
  }
}
```

#### `src/i18n/index.js`

```javascript
/**
 * i18n Configuration
 * Internationalization setup using i18next
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as RNLocalize from 'react-native-localize';

import en from './locales/en.json';
import ar from './locales/ar.json';

// Language resources
const resources = {
  en: { translation: en },
  ar: { translation: ar },
};

// Detect user's preferred language
const detectLanguage = async () => {
  try {
    // First check AsyncStorage for saved preference
    const savedLanguage = await AsyncStorage.getItem('userLanguage');
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ar')) {
      return savedLanguage;
    }

    // Fall back to device locale
    const locales = RNLocalize.getLocales();
    if (locales && locales.length > 0) {
      const deviceLanguage = locales[0].languageCode;
      if (deviceLanguage.startsWith('ar')) {
        return 'ar';
      }
    }

    return 'en'; // Default fallback
  } catch (error) {
    console.warn('Error detecting language:', error);
    return 'en';
  }
};

// Initialize i18n
const initI18n = async () => {
  const detectedLanguage = await detectLanguage();

  i18n.use(initReactI18next).init({
    resources,
    lng: detectedLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already escapes
    },
    react: {
      useSuspense: false, // Don't use Suspense for React Native
    },
  });
};

initI18n();

export default i18n;
```

#### `src/context/LanguageContext.js`

```javascript
/**
 * Language Context
 * Manages app language state and provides language switching functionality
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';
import { I18nManager } from 'react-native';

const LanguageContext = createContext(null);

const STORAGE_KEY = 'userLanguage';

// Language options
export const LANGUAGES = {
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    isRTL: false,
  },
  ar: {
    code: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    isRTL: true,
  },
};

export const LanguageProvider = ({ children }) => {
  const { i18n } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isRTL, setIsRTL] = useState(false);

  // Load saved language on mount
  useEffect(() => {
    loadSavedLanguage();
  }, []);

  const loadSavedLanguage = async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedLanguage && LANGUAGES[savedLanguage]) {
        changeLanguage(savedLanguage);
      } else {
        // Set initial RTL state
        setIsRTL(I18nManager.isRTL);
      }
    } catch (error) {
      console.warn('Error loading saved language:', error);
    }
  };

  const changeLanguage = async languageCode => {
    try {
      const language = LANGUAGES[languageCode];
      if (!language) return;

      // Check if RTL needs to change
      const needsRTLChange = language.isRTL !== I18nManager.isRTL;

      // Update i18n
      await i18n.changeLanguage(languageCode);

      // Update state
      setCurrentLanguage(languageCode);
      setIsRTL(language.isRTL);

      // Persist to AsyncStorage
      await AsyncStorage.setItem(STORAGE_KEY, languageCode);

      // Handle RTL - requires app restart
      if (needsRTLChange) {
        I18nManager.allowRTL(language.isRTL);
        I18nManager.forceRTL(language.isRTL);

        // Note: For RTL to take full effect, app needs to restart
        // You may want to show a message to user or auto-restart
        // Restart.restart();
      }
    } catch (error) {
      console.warn('Error changing language:', error);
    }
  };

  const value = {
    currentLanguage,
    isRTL,
    languages: LANGUAGES,
    changeLanguage,
    t: i18n.t.bind(i18n),
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export default LanguageContext;
```

#### `src/hooks/useTranslation.js`

```javascript
/**
 * useTranslation Hook
 * Custom hook providing translation function and language utilities
 */

import { useTranslation as useI18nTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';

export const useTranslation = namespace => {
  const { t: i18nT, i18n } = useI18nTranslation(namespace);
  const { isRTL, currentLanguage } = useLanguage();

  // Enhanced translation function with fallback
  const t = (key, options) => {
    return i18nT(key, { ...options, defaultValue: key });
  };

  return {
    t,
    i18n,
    isRTL,
    currentLanguage,
    dir: isRTL ? 'rtl' : 'ltr',
  };
};

export default useTranslation;
```

---

## Phase 2: RTL Support

### 2.1 RTL Configuration

Add to `src/utils/rtl.js`:

```javascript
/**
 * RTL Utilities
 * Helper functions for handling RTL layout
 */

import { I18nManager, StyleSheet } from 'react-native';
import { useLanguage } from '../context/LanguageContext';

// Hook for RTL-aware styles
export const useRTL = () => {
  const { isRTL } = useLanguage();

  return {
    isRTL,
    rtlStyle: isRTL ? styles.rtl : null,
    ltrStyle: isRTL ? null : styles.ltr,
    textAlign: isRTL ? 'right' : 'left',
    flexDirection: isRTL ? 'row-reverse' : 'row',
    flexDirectionRow: isRTL ? 'row-reverse' : 'row',
    alignItems: isRTL ? 'flex-end' : 'flex-start',
  };
};

// Helper to flip values for RTL
export const flipRTL = (ltrValue, rtlValue, isRTL) => {
  return isRTL ? rtlValue : ltrValue;
};

const styles = StyleSheet.create({
  rtl: {
    flexDirection: 'row-reverse',
    textAlign: 'right',
  },
  ltr: {
    flexDirection: 'row',
    textAlign: 'left',
  },
});
```

### 2.2 Component Updates for RTL

#### Before (Example):

```javascript
<View style={styles.row}>
  <Icon style={styles.leftIcon} />
  <Text>Some Text</Text>
</View>;

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  leftIcon: { marginRight: 10 },
});
```

#### After (RTL-aware):

```javascript
const { isRTL } = useLanguage();

<View style={[styles.row, isRTL && styles.rowRTL]}>
  <Icon style={[styles.icon, isRTL && styles.iconRTL]} />
  <Text>Some Text</Text>
</View>;

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  rowRTL: { flexDirection: 'row-reverse' },
  icon: { marginRight: 10 },
  iconRTL: { marginRight: 0, marginLeft: 10 },
});
```

---

## Phase 3: Update Existing Components

### 3.1 LanguageBottomSheet.js

**Current Issues:**

- Hardcoded "Language" text
- Hardcoded "English" selection
- No Arabic option
- Doesn't actually change language

**Required Changes:**

```javascript
// Import translation hook
import { useTranslation } from '../../hooks/useTranslation';
import { useLanguage, LANGUAGES } from '../../context/LanguageContext';

const LanguageBottomSheet = ({ visible, onClose }) => {
  const { t } = useTranslation();
  const { currentLanguage, changeLanguage } = useLanguage();

  const handleLanguageSelect = async (languageCode) => {
    await changeLanguage(languageCode);
    setTimeout(handleClose, 200);
  };

  return (
    <Modal visible={visible} ...>
      {/* Header */}
      <Text style={styles.headerTitle}>{t('profile.language')}</Text>

      {/* Language Options */}
      <TouchableOpacity
        style={[styles.languageCard, currentLanguage === 'en' && styles.selectedCard]}
        onPress={() => handleLanguageSelect('en')}
      >
        <Text style={styles.languageLabel}>English</Text>
        {currentLanguage === 'en' && <TickCircle color={colors.secondary} />}
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.languageCard, currentLanguage === 'ar' && styles.selectedCard]}
        onPress={() => handleLanguageSelect('ar')}
      >
        <Text style={styles.languageLabel}>العربية</Text>
        {currentLanguage === 'ar' && <TickCircle color={colors.secondary} />}
      </TouchableOpacity>
    </Modal>
  );
};
```

### 3.2 LoginScreen.js

**Required Changes:**

```javascript
// Add import
import { useTranslation } from '../../../hooks/useTranslation';

const LoginScreen = () => {
  const { t } = useTranslation();

  return (
    <AuthLayout>
      <View style={styles.formContent}>
        {/* Title */}
        <Text style={styles.title}>{t('auth.welcomeBack')}</Text>
        <Text style={styles.subtitle}>{t('auth.welcomeMessage')}</Text>

        {/* Password Input */}
        <BaseInput
          placeholder={t('auth.password')}
          // ...
        />

        {/* Forgot Password */}
        <LinkButton
          title={t('auth.forgetPassword')}
          // ...
        />

        {/* Log In Button */}
        <PrimaryButton title={t('common.login')} onPress={handleLogin} />

        {/* Continue as Guest */}
        <SecondaryButton title={t('common.guest')} onPress={handleGuest} />

        {/* Sign Up Link */}
        <LinkButton
          title={
            <Text style={styles.loginText}>
              {t('auth.noAccount')}{' '}
              <Text style={styles.loginHighlight}>{t('common.signup')}</Text>
            </Text>
          }
          // ...
        />
      </View>
    </AuthLayout>
  );
};
```

### 3.3 Toast.js

**Required Changes:**

```javascript
import { useTranslation } from '../../hooks/useTranslation';

// Move TOAST_CONFIGS inside component or use translation keys
const getToastConfig = (t, type) => {
  const configs = {
    signup: {
      title: t('toast.accountCreated'),
      message: t('toast.accountCreatedMessage'),
    },
    login: {
      title: t('toast.loginSuccess'),
      message: t('toast.loginSuccessMessage'),
    },
    sentCode: {
      title: t('toast.resetLinkSent'),
      message: t('toast.resetLinkSentMessage'),
    },
  };
  return configs[type];
};

const Toast = ({ type, ...props }) => {
  const { t } = useTranslation();
  const config = getToastConfig(t, type);
  // ... rest of component
};
```

---

## Phase 4: App.jsx Integration

### Current App.jsx

```javascript
import { AppProvider } from './src/context/AppContext';
import { AuthProvider } from './src/context/AuthContext';

const App = () => {
  return (
    <AppProvider>
      <AuthProvider>{/* Navigation */}</AuthProvider>
    </AppProvider>
  );
};
```

### Updated App.jsx

```javascript
import './src/i18n'; // Import i18n configuration
import { AppProvider } from './src/context/AppContext';
import { AuthProvider } from './src/context/AuthContext';
import { LanguageProvider } from './src/context/LanguageContext';

const App = () => {
  return (
    <AppProvider>
      <LanguageProvider>
        <AuthProvider>{/* Navigation */}</AuthProvider>
      </LanguageProvider>
    </AppProvider>
  );
};
```

---

## Phase 5: Additional Dependencies

### Required npm packages:

```json
{
  "dependencies": {
    "i18next": "^23.7.6",
    "react-i18next": "^14.0.0",
    "react-native-localize": "^3.0.4"
  }
}
```

---

## Complete File Modification Checklist

### New Files to Create:

- [x] `src/i18n/index.js` - i18n configuration
- [x] `src/i18n/locales/en.json` - English translations
- [x] `src/i18n/locales/ar.json` - Arabic translations
- [x] `src/context/LanguageContext.js` - Language context
- [x] `src/hooks/useTranslation.js` - Translation hook
- [x] `src/utils/rtl.js` - RTL utilities

### Files to Modify:

- [x] `package.json` - Add dependencies
- [x] `App.jsx` - Wrap with LanguageProvider
- [x] `src/screens/Auth/login/LoginScreen.js` - Add translations
- [x] `src/screens/Auth/registration/CreateAccountScreen.js` - Add translations
- [x] `src/screens/Auth/forgotPassword/ForgotPasswordScreen.js` - Add translations
- [x] `src/screens/WelcomeScreen/WelcomeScreen.jsx` - Add translations
- [x] `src/screens/Home/HomeScreen.js` - Add translations
- [x] `src/screens/Profile/ProfileScreen.js` - Add translations
- [x] `src/components/ui/LanguageBottomSheet.js` - Connect to context
- [x] `src/components/ui/Toast.js` - Add translations
- [x] `src/components/ui/Buttons.js` - Add translations (if needed)
- [x] All other screens and components with hardcoded text

---

## Testing Checklist

### English Language:

- [x] All text displays correctly in English
- [x] Language persists across app restarts
- [x] LTR layout is correct

### Arabic Language:

- [x] All text displays correctly in Arabic
- [x] RTL layout is correct
- [x] Icons and images flip correctly
- [x] Text alignment is correct
- [x] Language persists across app restarts

### Language Switching:

- [x] Switching from English to Arabic works
- [x] Switching from Arabic to English works
- [x] Selected language is highlighted in bottom sheet
- [x] App correctly handles RTL changes (may require restart)
- [x] Language preference saved in AsyncStorage
- [x] Language preference loaded on app startup
- [x] Language selection available in WelcomeScreen
- [x] Immediate UI feedback on language change
- [x] Enhanced LanguageContext with better state management

### Enhanced Features Added:

- [x] Clickable language text in WelcomeScreen
- [x] LanguageBottomSheet integration in WelcomeScreen
- [x] Improved LanguageContext with immediate state updates
- [x] Better error handling and logging
- [x] Language change listeners for reactive updates
- [x] Debug component for testing language functionality

---

## Implementation Order

1. **Phase 1** - Create infrastructure files first
2. **Phase 2** - Set up RTL utilities
3. **Phase 3** - Update App.jsx with providers
4. **Phase 4** - Update screens one by one (start with Auth screens)
5. **Phase 5** - Update bottom sheets and modals
6. **Phase 6** - Update UI components
7. **Phase 7** - Test thoroughly in both languages
8. **Phase 8** - Add Arabic flag to LanguageBottomSheet

---

## Notes

### RTL Considerations:

- React Native's `I18nManager` handles RTL at the native level
- Layout direction automatically flips for Arabic
- Some components may need manual RTL adjustments (flexDirection, textAlign, margins)
- Consider using logical properties (`start`/`end` instead of `left`/`right`)

### Performance:

- Translation strings are loaded synchronously on app start
- AsyncStorage caches language preference for fast startup
- Consider lazy loading translation files for large apps

### Future Enhancements:

- Add more languages easily by creating new JSON files
- Support pluralization with i18next
- Add date/time/number formatting per locale
- Consider adding language-specific fonts if needed
