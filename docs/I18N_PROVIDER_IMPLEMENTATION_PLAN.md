# Internationalization (i18n) Provider Side Implementation Plan

## Overview

This document outlines the plan to add full internationalization support to the Provider side screens of the Beat Fan Mobile App. The Customer side already has i18n support, but the Provider side needs to be updated.

---

## Current State Analysis

### i18n Infrastructure ✅ (Already Complete)

| Component            | File Path                                  | Status                   |
| -------------------- | ------------------------------------------ | ------------------------ |
| i18n Configuration   | `src/i18n/index.js`                        | ✅ Complete              |
| English Translations | `src/i18n/locales/en.json`                 | ⚠️ Missing Provider keys |
| Arabic Translations  | `src/i18n/locales/ar.json`                 | ⚠️ Missing Provider keys |
| Translation Hook     | `src/hooks/useTranslation.js`              | ✅ Complete              |
| Language Context     | `src/context/LanguageContext.js`           | ✅ Complete              |
| Language Selector    | `src/components/ui/LanguageBottomSheet.js` | ✅ Complete              |

### Customer Side Status ✅ (Mostly Complete)

| Screen  | File Path                                      | Uses `useTranslation` |
| ------- | ---------------------------------------------- | --------------------- |
| Home    | `src/screens/Customer/Home/HomeScreen.js`      | ✅ Yes                |
| Tickets | `src/screens/Customer/Tickets/TicketScreen.js` | ✅ Yes                |

### Provider Side Status ❌ (Needs Implementation)

| Screen          | File Path                                                         | Uses `useTranslation` | Status                 |
| --------------- | ----------------------------------------------------------------- | --------------------- | ---------------------- |
| Settings        | `src/screens/Provider/Settings/SettingsScreen.js`                 | ⚠️ Partial            | Some hardcoded strings |
| Browse          | `src/screens/Provider/Browse/BrowseScreen.js`                     | ❌ No                 | All hardcoded          |
| Services        | `src/screens/Provider/Services/ServicesScreen.js`                 | ❌ No                 | All hardcoded          |
| Add Service     | `src/screens/Provider/Services/AddServiceScreen.js`               | ❌ No                 | All hardcoded          |
| Edit Service    | `src/screens/Provider/Services/EditServiceScreen.js`              | ❌ No                 | All hardcoded          |
| Notifications   | `src/screens/Provider/Notification/ProviderNotificationScreen.js` | ❌ No                 | All hardcoded          |
| Profile Details | `src/screens/Provider/Browse/ProviderProfileDetailsScreen.js`     | ❌ No                 | All hardcoded          |
| Service Detail  | `src/screens/Provider/ServiceDetailScreen.js`                     | ❌ No                 | All hardcoded          |

---

## Implementation Plan

### Phase 1: Add Provider Translations to JSON Files

#### 1.1 English Translations (`en.json`)

Add the following `provider` namespace to `src/i18n/locales/en.json`:

```json
{
  "provider": {
    "settings": {
      "title": "Settings",
      "subscription": "Subscription",
      "loggingOut": "Logging out..."
    },
    "browse": {
      "individual": "Individual (Musician / DJ / Performer)",
      "band": "Band / Group",
      "company": "Company / Agency"
    },
    "services": {
      "title": "Services",
      "searchPlaceholder": "Search....",
      "addService": "Add Service",
      "editService": "Edit Service",
      "saveChanges": "Save Changes",
      "deleteConfirm": "Are you sure you want to delete this service?",
      "deactivateConfirm": "Are you sure you want to deactivate this service?"
    },
    "addService": {
      "title": "Add Service",
      "editTitle": "Edit Service",
      "serviceName": "Service Name",
      "category": "Category",
      "location": "Location",
      "startingPrice": "Starting Price",
      "shortDescription": "Short Description",
      "selectServices": "Select Services",
      "attachMedia": "Attach Media",
      "upload": "Upload",
      "status": {
        "active": "Active",
        "inactive": "Inactive"
      },
      "categoryOptions": {
        "dj": "DJ",
        "artist": "Artist",
        "agency": "Agency"
      }
    },
    "notifications": {
      "title": "Notification",
      "newBooking": "New Booking Request",
      "newBookingDesc": "You have a new booking request for Wedding Event.",
      "serviceApproved": "Service Approved",
      "serviceApprovedDesc": "Your service \"DJ Performance\" has been approved.",
      "paymentReceived": "Payment Received",
      "paymentReceivedDesc": "Payment of $500 has been received for Event #1234.",
      "reviewReceived": "Review Received",
      "reviewReceivedDesc": "You received a 5-star review from John Doe.",
      "timeAgo": {
        "hours": "{count}h ago",
        "yesterday": "Yesterday",
        "days": "{count} days ago"
      }
    },
    "profileDetails": {
      "title": "Profile Details",
      "providerType": "Provider Type",
      "city": "City",
      "activityType": "Activity Type",
      "instrument": "Instrument",
      "about": "About",
      "previousWork": "Previous Work Description",
      "mediaTabs": {
        "images": "Images",
        "videos": "Videos",
        "audio": "Audio"
      },
      "whatsappContact": "What's App Contact"
    },
    "serviceDetail": {
      "title": "Details",
      "serviceName": "Service Name",
      "category": "Category",
      "location": "Location",
      "startingPrice": "Starting Price",
      "bio": "Bio",
      "selectServices": "Select Services",
      "attachedFiles": "Attached Files",
      "edit": "Edit",
      "delete": "Delete",
      "deactivate": "Deactivate"
    }
  }
}
```

#### 1.2 Arabic Translations (`ar.json`)

Add the following `provider` namespace to `src/i18n/locales/ar.json`:

```json
{
  "provider": {
    "settings": {
      "title": "الإعدادات",
      "subscription": "الاشتراك",
      "loggingOut": "جاري تسجيل الخروج..."
    },
    "browse": {
      "individual": "فرد (موسيقي / دي جي / فنان)",
      "band": "فرقة / مجموعة",
      "company": "شركة / وكالة"
    },
    "services": {
      "title": "الخدمات",
      "searchPlaceholder": "بحث....",
      "addService": "إضافة خدمة",
      "editService": "تعديل الخدمة",
      "saveChanges": "حفظ التغييرات",
      "deleteConfirm": "هل أنت متأكد أنك تريد حذف هذه الخدمة؟",
      "deactivateConfirm": "هل أنت متأكد أنك تريد إلغاء تفعيل هذه الخدمة؟"
    },
    "addService": {
      "title": "إضافة خدمة",
      "editTitle": "تعديل الخدمة",
      "serviceName": "اسم الخدمة",
      "category": "الفئة",
      "location": "الموقع",
      "startingPrice": "السعر المبدئي",
      "shortDescription": "وصف قصير",
      "selectServices": "اختر الخدمات",
      "attachMedia": "إرفاق وسائط",
      "upload": "رفع",
      "status": {
        "active": "نشط",
        "inactive": "غير نشط"
      },
      "categoryOptions": {
        "dj": "دي جي",
        "artist": "فنان",
        "agency": "وكالة"
      }
    },
    "notifications": {
      "title": "الإشعارات",
      "newBooking": "طلب حجز جديد",
      "newBookingDesc": "لديك طلب حجز جديد لحفل زفاف.",
      "serviceApproved": "تمت الموافقة على الخدمة",
      "serviceApprovedDesc": "تمت الموافقة على خدمتك \"أداء الدي جي\".",
      "paymentReceived": "تم استلام الدفع",
      "paymentReceivedDesc": "تم استلام دفعة بقيمة 500 دولار للحفل رقم 1234.",
      "reviewReceived": "تم استلام تقييم",
      "reviewReceivedDesc": "حصلت على تقييم 5 نجوم من أحمد محمد.",
      "timeAgo": {
        "hours": "منذ {count} ساعة",
        "yesterday": "أمس",
        "days": "منذ {count} أيام"
      }
    },
    "profileDetails": {
      "title": "تفاصيل الملف الشخصي",
      "providerType": "نوع مقدم الخدمة",
      "city": "المدينة",
      "activityType": "نوع النشاط",
      "instrument": "الآلة",
      "about": "حول",
      "previousWork": "وصف الأعمال السابقة",
      "mediaTabs": {
        "images": "صور",
        "videos": "فيديوهات",
        "audio": "صوتيات"
      },
      "whatsappContact": "تواصل عبر واتساب"
    },
    "serviceDetail": {
      "title": "التفاصيل",
      "serviceName": "اسم الخدمة",
      "category": "الفئة",
      "location": "الموقع",
      "startingPrice": "السعر المبدئي",
      "bio": "السيرة الذاتية",
      "selectServices": "اختر الخدمات",
      "attachedFiles": "الملفات المرفقة",
      "edit": "تعديل",
      "delete": "حذف",
      "deactivate": "إلغاء التفعيل"
    }
  }
}
```

---

### Phase 2: Update Provider Screens

#### 2.1 SettingsScreen.js

**Current Issues:**

- Header title "Settings" is hardcoded
- "Subscription" menu item is hardcoded
- Toast messages are hardcoded

**Changes Required:**

```javascript
// Import
import { useTranslation } from '../../../hooks/useTranslation';

// In component
const { t } = useTranslation();

// Replace strings
title={t('provider.settings.title')}  // Header
title={t('provider.settings.subscription')}  // Subscription menu
title="Are you sure you want to logout account?" → title={t('profile.logoutConfirm')}
```

#### 2.2 BrowseScreen.js

**Current Issues:**

- All tab labels are hardcoded
- No i18n import

**Changes Required:**

```javascript
// Import
import { useTranslation } from '../../../hooks/useTranslation';

// In component
const { t } = useTranslation();

// Tabs configuration
const tabs = [
  { id: 'individual', label: t('provider.browse.individual') },
  { id: 'band', label: t('provider.browse.band') },
  { id: 'company', label: t('provider.browse.company') },
];
```

#### 2.3 ServicesScreen.js

**Current Issues:**

- Header title "Services" is hardcoded
- Search placeholder is hardcoded
- "Add Service" button text is hardcoded
- Confirmation messages are hardcoded

**Changes Required:**

```javascript
// Import
import { useTranslation } from '../../../hooks/useTranslation';

// In component
const { t } = useTranslation();

// Replace strings
title={t('provider.services.title')}
placeholder={t('provider.services.searchPlaceholder')}
setToastMessage(t('provider.services.deleteConfirm'))
setToastMessage(t('provider.services.deactivateConfirm'))
<Text style={styles.addButtonText}>{t('provider.services.addService')}</Text>
```

#### 2.4 AddServiceScreen.js

**Current Issues:**

- Header title "Add Service" is hardcoded
- All form field placeholders are hardcoded
- Dropdown options are hardcoded
- Button text is hardcoded

**Changes Required:**

```javascript
// Import
import { useTranslation } from '../../../hooks/useTranslation';

// In component
const { t } = useTranslation();

// Replace strings
title={t('provider.addService.title')}
placeholder={t('provider.addService.serviceName')}
placeholder={t('provider.addService.category')}
placeholder={t('provider.addService.location')}
placeholder={t('provider.addService.startingPrice')}
placeholder={t('provider.addService.shortDescription')}
title={t('provider.addService.selectServices')}
title={t('provider.addService.attachMedia')}
title={t('provider.services.addService')}

// Status options
const statusOptions = [t('provider.addService.status.active'), t('provider.addService.status.inactive')];

// Category options
const categoryOptions = [t('provider.addService.categoryOptions.dj'), t('provider.addService.categoryOptions.artist'), t('provider.addService.categoryOptions.agency')];
```

#### 2.5 EditServiceScreen.js

**Current Issues:**

- Same as AddServiceScreen.js but with "Edit Service" title
- "Save Changes" button text

**Changes Required:**

```javascript
// Import
import { useTranslation } from '../../../hooks/useTranslation';

// In component
const { t } = useTranslation();

// Replace strings (same as AddService plus)
title={t('provider.addService.editTitle')}
title={t('provider.services.saveChanges')}
```

#### 2.6 ProviderNotificationScreen.js

**Current Issues:**

- Header title "Notification" is hardcoded
- All notification titles and descriptions are hardcoded
- Time labels are hardcoded

**Changes Required:**

```javascript
// Import
import { useTranslation } from '../../../hooks/useTranslation';

// In component
const { t } = useTranslation();

// Replace strings
title={t('provider.notifications.title')}

// Notification data should come from API, but mock data needs translation
title={t('provider.notifications.newBooking')}
description={t('provider.notifications.newBookingDesc')}
```

#### 2.7 ProviderProfileDetailsScreen.js

**Current Issues:**

- Header title "Profile Details" is hardcoded
- All info labels are hardcoded
- Media tab labels are hardcoded
- Button text is hardcoded

**Changes Required:**

```javascript
// Import
import { useTranslation } from '../../../hooks/useTranslation';

// In component
const { t } = useTranslation();

// Replace strings
title={t('provider.profileDetails.title')}
label={t('provider.profileDetails.providerType')}
label={t('provider.profileDetails.city')}
label={t('provider.profileDetails.activityType')}
label={t('provider.profileDetails.instrument')}
title={t('provider.profileDetails.about')}
title={t('provider.profileDetails.previousWork')}
title={t('provider.profileDetails.whatsappContact')}

// Media tabs
{['images', 'videos', 'audio'].map((tab) => (
  // tab labels: t(`provider.profileDetails.mediaTabs.${tab}`)
)}
```

#### 2.8 ServiceDetailScreen.js

**Current Issues:**

- Header title "Details" is hardcoded
- All field labels are hardcoded
- Menu items are hardcoded
- Button text is hardcoded

**Changes Required:**

```javascript
// Import
import { useTranslation } from '../../../hooks/useTranslation';

// In component
const { t } = useTranslation();

// Replace strings
title={t('provider.serviceDetail.title')}
label={t('provider.serviceDetail.serviceName')}
label={t('provider.serviceDetail.category')}
label={t('provider.serviceDetail.location')}
label={t('provider.serviceDetail.startingPrice')}
label={t('provider.serviceDetail.bio')}
label={t('provider.serviceDetail.selectServices')}
label={t('provider.serviceDetail.attachedFiles')}
title={t('provider.serviceDetail.edit')}

// Menu items
label={t('provider.serviceDetail.delete')}
label={t('provider.serviceDetail.deactivate')}
```

---

## Files to Modify Summary

| File                                                              | Type   | Changes                                           |
| ----------------------------------------------------------------- | ------ | ------------------------------------------------- |
| `src/i18n/locales/en.json`                                        | JSON   | Add `provider` namespace (~60 keys)               |
| `src/i18n/locales/ar.json`                                        | JSON   | Add `provider` namespace with Arabic translations |
| `src/screens/Provider/Settings/SettingsScreen.js`                 | Screen | Add i18n, fix hardcoded strings                   |
| `src/screens/Provider/Browse/BrowseScreen.js`                     | Screen | Add i18n, translate tab labels                    |
| `src/screens/Provider/Services/ServicesScreen.js`                 | Screen | Add i18n, translate all strings                   |
| `src/screens/Provider/Services/AddServiceScreen.js`               | Screen | Add i18n, translate form fields                   |
| `src/screens/Provider/Services/EditServiceScreen.js`              | Screen | Add i18n, translate form fields                   |
| `src/screens/Provider/Notification/ProviderNotificationScreen.js` | Screen | Add i18n, translate notifications                 |
| `src/screens/Provider/Browse/ProviderProfileDetailsScreen.js`     | Screen | Add i18n, translate all labels                    |
| `src/screens/Provider/ServiceDetailScreen.js`                     | Screen | Add i18n, translate all labels                    |

---

## Testing Checklist

After implementation, test the following:

- [ ] Language switch from Settings screen works correctly
- [ ] All Provider screens display in English (default)
- [ ] All Provider screens display in Arabic when language is switched
- [ ] RTL layout works correctly in Arabic mode
- [ ] No hardcoded strings remain in any Provider screen
- [ ] App restarts correctly when switching between LTR/RTL languages

---

## Notes

1. **RTL Support**: The app already has RTL support via `I18nManager`. When switching to Arabic, the app may need to restart for full RTL layout changes.

2. **Mock Data**: Some screens have mock data (notifications, providers). In production, this data will come from the API and should be translated server-side.

3. **Status Values**: Status values like "Active/Inactive" are used in dropdowns and badges. These need to be translated but also need to match any API values.

4. **Time Labels**: Time labels like "2h ago", "Yesterday" etc. should use a library like `date-fns` with i18n support for proper localization.

---

## Estimated Effort

| Task                           | Time Estimate |
| ------------------------------ | ------------- |
| Add translations to JSON files | 30 min        |
| Update 8 Provider screens      | 2 hours       |
| Testing                        | 30 min        |
| **Total**                      | **3 hours**   |

---

## Approval

- [ ] Plan reviewed and approved
- [ ] Ready to implement in ACT MODE
