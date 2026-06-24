# Remaining Android Responsive Layout Fix Plan

## Overview
This plan outlines the remaining screens and components that need hardcoded pixel values replaced with responsive utilities (wp, hp, fontSize, spacing, borderRadius) to ensure proper scaling on Android devices.

## Progress Summary
- **Completed**: 23 files (~650+ values fixed)
- **Remaining**: 49 files
- **Total**: 72 files

---

## Phase 4: Remaining Auth Screens (5 files)

### 1. ForgotPasswordScreen.js
**Path**: `src/screens/Auth/forgotPassword/ForgotPasswordScreen.js`
**Expected fixes**: Input heights, button dimensions, spacing, fonts
**Priority**: Medium

### 2. ResetPasswordScreen.js
**Path**: `src/screens/Auth/forgotPassword/ResetPasswordScreen.js`
**Expected fixes**: Input heights, button dimensions, spacing, fonts
**Priority**: Medium

### 3. OTPVerificationScreen.js
**Path**: `src/screens/Auth/registration/OTPVerificationScreen.js`
**Expected fixes**: OTP input dimensions, spacing, fonts, button sizes
**Priority**: High

### 4. ProviderTypeScreen.js
**Path**: `src/screens/Auth/registration/ProviderTypeScreen.js`
**Expected fixes**: Card dimensions, spacing, fonts, button sizes
**Priority**: Medium

### 5. SubscriptionScreen.js
**Path**: `src/screens/Auth/registration/SubscriptionScreen.js`
**Expected fixes**: Card dimensions, spacing, fonts, button sizes
**Priority**: High

### 6. SuccessScreen.js
**Path**: `src/screens/Auth/registration/SuccessScreen.js`
**Expected fixes**: Icon sizes, spacing, fonts, button sizes
**Priority**: Low

---

## Phase 5: Remaining Customer Screens (2 files)

### 7. SearchScreen.js
**Path**: `src/screens/Customer/Search/SearchScreen.js`
**Expected fixes**: Search input height, spacing, fonts, card dimensions
**Priority**: Medium

### 8. TicketScreen.js
**Path**: `src/screens/Customer/Tickets/TicketScreen.js`
**Expected fixes**: Card dimensions, spacing, fonts, button sizes
**Priority**: Medium

---

## Phase 6: Remaining Provider Screens (7 files)

### 9. BrowseScreen.js
**Path**: `src/screens/Provider/Browse/BrowseScreen.js`
**Expected fixes**: Card dimensions, spacing, fonts, filter button sizes
**Priority**: High

### 10. ProviderNotificationScreen.js
**Path**: `src/screens/Provider/Notification/ProviderNotificationScreen.js`
**Expected fixes**: Notification item heights, spacing, fonts
**Priority**: Medium

### 11. ServiceDetailScreen.js
**Path**: `src/screens/Provider/ServiceDetailScreen.js`
**Expected fixes**: Image dimensions, spacing, fonts, button sizes
**Priority**: High

### 12. AddServiceScreen.js
**Path**: `src/screens/Provider/Services/AddServiceScreen.js`
**Expected fixes**: Input heights, spacing, fonts, button sizes
**Priority**: High

### 13. EditServiceScreen.js
**Path**: `src/screens/Provider/Services/EditServiceScreen.js`
**Expected fixes**: Input heights, spacing, fonts, button sizes
**Priority**: High

### 14. ServicesScreen.js
**Path**: `src/screens/Provider/Services/ServicesScreen.js`
**Expected fixes**: Card dimensions, spacing, fonts, button sizes
**Priority**: High

### 15. SettingsScreen.js
**Path**: `src/screens/Provider/Settings/SettingsScreen.js`
**Expected fixes**: Menu item heights, spacing, fonts, button sizes
**Priority**: Medium

---

## Phase 7: Remaining Shared Screens (5 files)

### 16. ChangePasswordScreen.js
**Path**: `src/screens/Shared/Profile/ChangePasswordScreen.js`
**Expected fixes**: Input heights, spacing, fonts, button sizes
**Priority**: Medium

### 17. FavouritesScreen.js
**Path**: `src/screens/Shared/Profile/FavouritesScreen.js`
**Expected fixes**: Card dimensions, spacing, fonts
**Priority**: Medium

### 18. NotificationScreen.js
**Path**: `src/screens/Shared/Profile/NotificationScreen.js`
**Expected fixes**: Notification item heights, spacing, fonts
**Priority**: Medium

### 19. TermsAndConditionsScreen.js
**Path**: `src/screens/Shared/Profile/TermsAndConditionsScreen.js`
**Expected fixes**: Text spacing, fonts, button sizes
**Priority**: Low

### 20. TestNavigationScreen.js
**Path**: `src/screens/Test/TestNavigationScreen.js`
**Expected fixes**: Button sizes, spacing
**Priority**: Low (test screen)

---

## Phase 8: Remaining UI Components (19 files)

### 21. AutoScrollView.js
**Path**: `src/components/ui/AutoScrollView.js`
**Expected fixes**: Padding, spacing
**Priority**: Low (layout component)

### 22. Buttons.js
**Path**: `src/components/ui/Buttons.js`
**Expected fixes**: Button dimensions, fonts, border radius
**Priority**: High

### 23. Dropdown.js
**Path**: `src/components/ui/Dropdown.js`
**Expected fixes**: Dropdown height, spacing, fonts, border radius
**Priority**: Medium

### 24. FormField.js
**Path**: `src/components/ui/FormField.js`
**Expected fixes**: Input heights, spacing, fonts, border radius
**Priority**: Medium

### 25. IconInput.js
**Path**: `src/components/ui/IconInput.js`
**Expected fixes**: Input heights, icon sizes, spacing, border radius
**Priority**: Medium

### 26. KebabMenu.js
**Path**: `src/components/ui/KebabMenu.js`
**Expected fixes**: Menu item heights, spacing, fonts, border radius
**Priority**: High

### 27. NotificationItem.js
**Path**: `src/components/ui/NotificationItem.js`
**Expected fixes**: Item heights, spacing, fonts, icon sizes
**Priority**: Medium

### 28. PasswordInput.js
**Path**: `src/components/ui/PasswordInput.js`
**Expected fixes**: Input heights, icon sizes, spacing, border radius
**Priority**: Medium

### 29. PhoneInput.js
**Path**: `src/components/ui/PhoneInput.js`
**Expected fixes**: Input heights, spacing, fonts, border radius
**Priority**: Medium

### 30. PhoneInputField.js
**Path**: `src/components/ui/PhoneInputField.js`
**Expected fixes**: Input heights, spacing, fonts, border radius
**Priority**: Medium

### 31. ProfileImagePicker.js
**Path**: `src/components/ui/ProfileImagePicker.js`
**Expected fixes**: Avatar sizes, spacing, fonts, button sizes
**Priority**: Medium

### 32. ProfileImageUpload.js
**Path**: `src/components/ui/ProfileImageUpload.js`
**Expected fixes**: Avatar sizes, spacing, fonts, button sizes
**Priority**: Medium

### 33. SectionHeader.js
**Path**: `src/components/ui/SectionHeader.js`
**Expected fixes**: Spacing, fonts, button sizes
**Priority**: Low

### 34. SegmentedControl.js
**Path**: `src/components/ui/SegmentedControl.js`
**Expected fixes**: Tab heights, spacing, fonts, border radius
**Priority**: Medium

### 35. SocialMediaBottomSheet.js
**Path**: `src/components/ui/SocialMediaBottomSheet.js`
**Expected fixes**: Button sizes, spacing, fonts, border radius
**Priority**: Medium

### 36. SubscriptionCard.js
**Path**: `src/components/ui/SubscriptionCard.js`
**Expected fixes**: Card dimensions, spacing, fonts, button sizes
**Priority**: High

### 37. TicketCard.js
**Path**: `src/components/ui/TicketCard.js`
**Expected fixes**: Card dimensions, spacing, fonts, button sizes
**Priority**: High

### 38. UploadBox.js
**Path**: `src/components/ui/UploadBox.js`
**Expected fixes**: Box dimensions, spacing, fonts, border radius
**Priority**: Medium

### 39. ContactContent.js
**Path**: `src/components/ui/bottomSheet/ContactContent.js`
**Expected fixes**: Button sizes, spacing, fonts
**Priority**: Low

### 40. FilterContent.js
**Path**: `src/components/ui/bottomSheet/FilterContent.js`
**Expected fixes**: Filter item heights, spacing, fonts
**Priority**: Medium

### 41. LanguageContent.js
**Path**: `src/components/ui/bottomSheet/LanguageContent.js`
**Expected fixes**: Language item heights, spacing, fonts
**Priority**: Medium

### 42. SearchContent.js
**Path**: `src/components/ui/bottomSheet/SearchContent.js`
**Expected fixes**: Search input height, spacing, fonts
**Priority**: Medium

---

## Conversion Reference

### Responsive Utilities
- `wp(size)` - Width percentage (for horizontal dimensions)
- `hp(size)` - Height percentage (for vertical dimensions)
- `fontSize(size)` - Responsive font size
- `spacing(size)` - Responsive spacing (margin, padding)
- `borderRadius(size)` - Responsive border radius

### Common Conversions
- **Heights**: `50` → `hp(50)`, `120` → `hp(120)`
- **Widths**: `161` → `wp(161)`, `183` → `wp(183)`
- **Font sizes**: `14` → `fontSize(14)`, `18` → `fontSize(18)`
- **Spacing**: `16` → `spacing(16)`, `24` → `spacing(24)`
- **Border radius**: `8` → `borderRadius(8)`, `12` → `borderRadius(12)`

---

## Execution Order

### Priority 1 (High Impact)
1. SubscriptionScreen.js
2. OTPVerificationScreen.js
3. BrowseScreen.js
4. ServiceDetailScreen.js
5. AddServiceScreen.js
6. EditServiceScreen.js
7. ServicesScreen.js (Provider)
8. Buttons.js
9. KebabMenu.js
10. SubscriptionCard.js
11. TicketCard.js

### Priority 2 (Medium Impact)
12. ForgotPasswordScreen.js
13. ResetPasswordScreen.js
14. ProviderTypeScreen.js
15. SearchScreen.js
16. TicketScreen.js
17. ProviderNotificationScreen.js
18. SettingsScreen.js
19. ChangePasswordScreen.js
20. FavouritesScreen.js
21. NotificationScreen.js
22. Dropdown.js
23. FormField.js
24. IconInput.js
25. NotificationItem.js
26. PasswordInput.js
27. PhoneInput.js
28. PhoneInputField.js
29. ProfileImagePicker.js
30. ProfileImageUpload.js
31. SegmentedControl.js
32. SocialMediaBottomSheet.js
33. UploadBox.js
34. FilterContent.js
35. LanguageContent.js
36. SearchContent.js

### Priority 3 (Low Impact)
37. SuccessScreen.js
38. TermsAndConditionsScreen.js
39. TestNavigationScreen.js
40. AutoScrollView.js
41. SectionHeader.js
42. ContactContent.js

---

## Testing Strategy

After each phase:
1. Run on Android emulator with different screen sizes:
   - Small: 360x640
   - Normal: 393x852
   - Large: 412x892
2. Compare with iPhone reference
3. Check for:
   - Overflow issues
   - Cut-off text
   - Misaligned buttons
   - Incorrect spacing

---

## Notes
- All files should import responsive utilities from `../../theme` or `../../../theme`
- Use existing theme values where possible before adding new ones
- Maintain consistent naming conventions
- Test on multiple Android screen sizes after each batch
