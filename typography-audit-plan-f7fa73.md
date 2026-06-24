# Typography System Overhaul Plan

Replace the current typography setup with a comprehensive preset-based system where font weights automatically apply through predefined text styles.

---

## Phase 1: Update Theme (COMPLETED)

**Status:** ✅ DONE

**Task:** Update `/src/theme/index.js` with new typography system

**Changes Made:**
- Deleted old typography section (lines 59-79)
- Added new `typography` object with complete presets
- Kept `FontFamily` export for backward compatibility

**New Typography Exports:**
```javascript
export const typography = {
  // Headers hierarchy
  h1: { fontFamily: 'Montserrat-Bold', fontWeight: '700', fontSize: 32, lineHeight: 38 },
  h2: { fontFamily: 'Montserrat-Bold', fontWeight: '700', fontSize: 28, lineHeight: 34 },
  h3: { fontFamily: 'Montserrat-SemiBold', fontWeight: '600', fontSize: 24, lineHeight: 30 },
  h4: { fontFamily: 'Montserrat-SemiBold', fontWeight: '600', fontSize: 20, lineHeight: 26 },
  h5: { fontFamily: 'Montserrat-SemiBold', fontWeight: '600', fontSize: 18, lineHeight: 24 },
  h6: { fontFamily: 'Montserrat-Medium', fontWeight: '500', fontSize: 16, lineHeight: 22 },

  // Body text
  bodyLarge: { fontFamily: 'Montserrat-Regular', fontWeight: '400', fontSize: 18, lineHeight: 26 },
  body: { fontFamily: 'Montserrat-Regular', fontWeight: '400', fontSize: 16, lineHeight: 24 },
  bodySmall: { fontFamily: 'Montserrat-Regular', fontWeight: '400', fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: 'Montserrat-Regular', fontWeight: '400', fontSize: 12, lineHeight: 16 },

  // Weight variants (use with custom fontSize)
  regular: { fontFamily: 'Montserrat-Regular', fontWeight: '400' },
  medium: { fontFamily: 'Montserrat-Medium', fontWeight: '500' },
  semibold: { fontFamily: 'Montserrat-SemiBold', fontWeight: '600' },
  bold: { fontFamily: 'Montserrat-Bold', fontWeight: '700' },

  // Specialized presets
  button: { fontFamily: 'Montserrat-SemiBold', fontWeight: '600', fontSize: 18 },
  buttonSmall: { fontFamily: 'Montserrat-SemiBold', fontWeight: '600', fontSize: 14 },
  label: { fontFamily: 'Montserrat-Medium', fontWeight: '500', fontSize: 14 },
  labelSmall: { fontFamily: 'Montserrat-Medium', fontWeight: '500', fontSize: 12 },
  price: { fontFamily: 'Montserrat-SemiBold', fontWeight: '600', fontSize: 20 },
  priceSmall: { fontFamily: 'Montserrat-SemiBold', fontWeight: '600', fontSize: 16 },
  screenTitle: { fontFamily: 'Montserrat-SemiBold', fontWeight: '600', fontSize: 30, lineHeight: 36 },
  sectionTitle: { fontFamily: 'Montserrat-SemiBold', fontWeight: '600', fontSize: 18, lineHeight: 24 },
  cardTitle: { fontFamily: 'Montserrat-SemiBold', fontWeight: '600', fontSize: 16, lineHeight: 22 },
};
```

---

## Phase 2: Update Ticket Screens (COMPLETED)

**Status:** ✅ DONE

**Files Updated:**
1. `/src/screens/Customer/Tickets/TicketDetailScreen.js`
2. `/src/screens/Customer/Tickets/SelectTicketScreen.js`
3. `/src/screens/Customer/Tickets/OrderSummaryScreen.js`

**Usage Pattern:**
```javascript
// Import
import { colors, typography } from '../../../theme';

// Usage with spread operator
infoValue: {
  ...typography.semibold,
  fontSize: 14,
  lineHeight: 17,
  color: colors.loginBackground,
},

// Or use preset directly
<Text style={typography.h4}>Title</Text>
```

---

## Phase 3: Update Remaining Screens (PENDING)

**Status:** ⏳ NOT STARTED

**Files to Update (28 total screens, 24 components = 52 files):**

**Auth Screens (7):**
- [ ] `WelcomeScreen.jsx` - Use `typography.h2`, `typography.body`
- [ ] `LoginScreen.js` - Use `typography.screenTitle`, `typography.body`
- [ ] `CreateAccountScreen.js` - Use `typography.screenTitle`
- [ ] `SuccessScreen.js` - Use `typography.screenTitle`
- [ ] `ForgotPasswordScreen.js` - Use `typography.screenTitle`, `typography.body`
- [ ] `ResetPasswordScreen.js` - Use `typography.screenTitle`, `typography.body`
- [ ] `OTPVerificationScreen.js` - Use `typography.screenTitle`, `typography.body`

**Customer Screens (6):**
- [ ] `HomeScreen.js` - Use `typography.h6`, `typography.cardTitle`
- [ ] `SearchScreen.js` - Use `typography.medium`
- [ ] `TicketScreen.js` - Use `typography.sectionTitle`, `typography.medium`
- [ ] `TicketDetailScreen.js` ✅ DONE
- [ ] `SelectTicketScreen.js` ✅ DONE
- [ ] `OrderSummaryScreen.js` ✅ DONE
- [ ] `PaymentScreen.js` - Use `typography.semibold`, `typography.medium`
- [ ] `AddNewCardScreen.js` - Use `typography.screenTitle`, `typography.label`

**Shared/Event Screens (3):**
- [ ] `EventsScreen.js` - Use `typography.sectionTitle`
- [ ] `EventsFilterScreen.js` - Use `typography.medium`, `typography.regular`
- [ ] `EventDetailScreen.js` - Use `typography.h4`, `typography.body`

**Shared/Profile Screens (5):**
- [ ] `ProfileScreen.js` - Use `typography.h6`, `typography.label`
- [ ] `ProfileEditScreen.js` - Use `typography.semibold`, `typography.medium`
- [ ] `ChangePasswordScreen.js` - Use `typography.screenTitle`, `typography.label`
- [ ] `FavouritesScreen.js` - Use `typography.h4`, `typography.body`
- [ ] `NotificationScreen.js` - Use `typography.sectionTitle`, `typography.body`
- [ ] `TermsAndConditionsScreen.js` - Use `typography.bodySmall`

**Shared/Service Screens (3):**
- [ ] `ServicesScreen.js` - Use `typography.sectionTitle`
- [ ] `ServicesFilterScreen.js` - Use `typography.medium`, `typography.regular`
- [ ] `ServiceDetailScreen.js` - Use `typography.h4`, `typography.label`

**Test Screens (1):**
- [ ] `TestNavigationScreen.js` - Use `typography.h4`, `typography.body`

**Migration Pattern for Each File:**
1. Change import: `import { colors, typography } from '../../../theme';`
2. Replace `fontFamily: FontFamily.xxx` with `...typography.xxx`
3. Remove any manual `fontWeight` properties
4. Keep custom `fontSize`, `color`, `lineHeight` as overrides

---

## Phase 4: Update Components (PENDING)

**Status:** ⏳ NOT STARTED

**Files to Update (24 components):**

**UI Components:**
- [ ] `Buttons.js` - Use `typography.button`
- [ ] `BaseInput.js` - Use `typography.regular`, `typography.medium`
- [ ] `IconInput.js` - Use `typography.regular`
- [ ] `PasswordInput.js` - Use `typography.regular`
- [ ] `PhoneInput.js` - Use `typography.regular`
- [ ] `FormField.js` - Use `typography.label`
- [ ] `Card.js` - Use `typography.cardTitle`, `typography.bodySmall`
- [ ] `TicketCard.js` - Use `typography.cardTitle`, `typography.label`
- [ ] `EventCarousel.js` - Use `typography.h5`, `typography.bodySmall`
- [ ] `MediaCarousel.js` - Use `typography.caption`
- [ ] `Toast.js` - Use `typography.medium`, `typography.regular`
- [ ] `BottomSheet.js` - Use `typography.h6`, `typography.body`
- [ ] `FilterBottomSheet.js` - Use `typography.h6`, `typography.label`
- [ ] `SelectTicketBottomSheet.js` - Use `typography.semibold`, `typography.medium`
- [ ] `SelectDayBottomSheet.js` - Use `typography.h6`, `typography.body`
- [ ] `ContactUsBottomSheet.js` - Use `typography.h6`, `typography.body`
- [ ] `LanguageBottomSheet.js` - Use `typography.h6`, `typography.body`
- [ ] `SearchBottomSheet.js` - Use `typography.h6`, `typography.body`
- [ ] `SocialMediaBottomSheet.js` - Use `typography.h6`, `typography.body`
- [ ] `WriteReviewBottomSheet.js` - Use `typography.h6`, `typography.body`
- [ ] `SectionHeader.js` - Use `typography.h5`

**Layout Components:**
- [ ] `SectionTitle.js` - Use `typography.sectionTitle`
- [ ] `UnifiedHeader.js` - Use `typography.h6`

**Debug Components:**
- [ ] `LanguageTest.js` - Use `typography.bold`

---

## Usage Reference

### When to Use Each Preset

| Preset | Use For |
|--------|---------|
| `typography.h1` | Main screen titles |
| `typography.h2` | Large section headers |
| `typography.h3` | Medium headers |
| `typography.h4` | Event names, card titles |
| `typography.h5` | Small headers |
| `typography.h6` | User names, mini headers |
| `typography.bodyLarge` | Large body text |
| `typography.body` | Standard body text |
| `typography.bodySmall` | Small body text |
| `typography.caption` | Labels, hints |
| `typography.button` | Primary buttons |
| `typography.buttonSmall` | Secondary buttons |
| `typography.label` | Form labels |
| `typography.price` | Prices |
| `typography.screenTitle` | Auth screen titles |
| `typography.sectionTitle` | List section headers |
| `typography.cardTitle` | Card titles |
| `typography.regular` | Custom size + regular weight |
| `typography.medium` | Custom size + medium weight |
| `typography.semibold` | Custom size + semibold weight |
| `typography.bold` | Custom size + bold weight |

### Spread Operator Pattern

```javascript
// For custom sizes with specific weight
myStyle: {
  ...typography.semibold,
  fontSize: 15,
  color: colors.black,
}

// For preset with color override
myStyle: {
  ...typography.h4,
  color: colors.secondary,
}
```

---

## Expected Outcome

- No manual `fontWeight` needed anywhere in the app
- All font weights properly applied on both iOS and Android
- Consistent typography scale across all screens
- Reduced code duplication

---

## Notes for Future Implementations

1. **Always use spread operator** when combining typography with custom styles
2. **Never add manual `fontWeight`** - it's already included in the preset
3. **Keep `FontFamily` export** for backward compatibility - don't remove it
4. **Order matters**: Spread typography first, then override specific properties

---

## Original Audit Data (Reference)

### Font Weights Used Across App
- `regular` (FontFamily.regular) - Body text, subtitles, captions
- `medium` (FontFamily.medium) - Labels, buttons, inputs
- `semibold` (FontFamily.semibold) - Titles, headers, prices
- `bold` (FontFamily.bold) - Emphasis, special text

### Common Font Sizes
- 32px - Screen titles (e.g., `title: { fontSize: 30 }` in LoginScreen)
- 24px - Large headers (e.g., `fontSize: 24` in ProfileScreen)
- 22px - Event names, subheaders
- 20px - Prices (e.g., `fontSize: 20.35` in SelectTicketScreen)
- 18px - Buttons, important labels
- 16px - Body text, user names
- 15px - Section titles, order numbers
- 14px - Body, content, most common size
- 12px - Small text, legends
