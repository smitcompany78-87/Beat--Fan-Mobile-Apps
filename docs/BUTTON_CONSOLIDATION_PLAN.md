# Button Consolidation Plan

## Overview

This document outlines the plan to consolidate all button patterns across the BeatFan mobile app into a single, reusable Button component with variants.

---

## Current State Analysis

### 1. Existing Button Components (`src/components/ui/Buttons.js`)

Currently has 4 separate components:

| Component         | Description                            | Style                                                                 |
| ----------------- | -------------------------------------- | --------------------------------------------------------------------- |
| `PrimaryButton`   | Solid secondary background, white text | `backgroundColor: colors.secondary`, `height: 50`, `borderRadius: 15` |
| `SecondaryButton` | Outlined border, secondary text        | `borderWidth: 1`, `borderColor: colors.secondary`, `height: 50`       |
| `GoogleButton`    | Social login with Google icon          | `flexDirection: 'row'`, includes Google logo image                    |
| `LinkButton`      | Text-only, underlined style            | No container, just styled text                                        |

### 2. Inline TouchableOpacity Buttons (Scattered Across Screens)

**Complete list of 43 files with TouchableOpacity usage:**

#### Screens

| File                      | Button Types                                                  |
| ------------------------- | ------------------------------------------------------------- |
| `WelcomeScreen.jsx`       | Customer/Provider buttons, Language button                    |
| `LoginScreen.js`          | Uses Button components (PrimaryButton, SecondaryButton, etc.) |
| `CreateAccountScreen.js`  | Checkbox agreement button, Uses Button components             |
| `ProviderTypeScreen.js`   | Uses PrimaryButton                                            |
| `SuccessScreen.js`        | Uses PrimaryButton                                            |
| `ForgotPasswordScreen.js` | Uses PrimaryButton                                            |
| `ResetPasswordScreen.js`  | TouchableOpacity for buttons                                  |
| `ProfileScreen.js`        | MenuItem component (TouchableOpacity), Edit button            |
| `ProfileEditScreen.js`    | TouchableOpacity buttons                                      |
| `EventsScreen.js`         | TouchableOpacity for event cards                              |
| `EventDetailScreen.js`    | Confirm button, Map button, Expandable sections               |
| `EventsFilterScreen.js`   | TouchableOpacity filter buttons                               |
| `ServicesScreen.js`       | TouchableOpacity for service cards                            |
| `ServiceDetailScreen.js`  | TouchableOpacity buttons                                      |
| `ServicesFilterScreen.js` | TouchableOpacity filter buttons                               |
| `HomeScreen.js`           | Avatar button, Notification button, Card favorite             |
| `PaymentScreen.js`        | Card selection buttons, Uses PrimaryButton                    |
| `OrderSummaryScreen.js`   | TouchableOpacity buttons                                      |
| `AddNewCardScreen.js`     | TouchableOpacity buttons                                      |
| `SelectTicketScreen.js`   | Seat selection buttons, Ticket type cards, Confirm button     |
| `TicketDetailScreen.js`   | TouchableOpacity buttons                                      |
| `SearchScreen.js`         | TouchableOpacity buttons                                      |

#### Components

| File                         | Button Types                            |
| ---------------------------- | --------------------------------------- |
| `TicketCard.js`              | View Ticket button                      |
| `EventCarousel.js`           | Buy Ticket button, View Details button  |
| `Card.js`                    | Favorite button (circular icon)         |
| `FilterBottomSheet.js`       | Apply button, Instrument toggle buttons |
| `BottomSheet.js`             | Close button (× icon)                   |
| `LanguageBottomSheet.js`     | Back button, Language selection cards   |
| `ContactUsBottomSheet.js`    | TouchableOpacity buttons                |
| `SocialMediaBottomSheet.js`  | TouchableOpacity buttons                |
| `WriteReviewBottomSheet.js`  | TouchableOpacity buttons                |
| `SelectTicketBottomSheet.js` | TouchableOpacity buttons                |
| `SelectDayBottomSheet.js`    | Day selection cards                     |
| `SearchBottomSheet.js`       | TouchableOpacity buttons                |
| `SectionHeader.js`           | "View All" link button                  |
| `MediaCarousel.js`           | TouchableOpacity for media items        |
| `Toast.js`                   | Action buttons in toasts                |
| `Dropdown.js`                | Dropdown selection button               |
| `BaseInput.js`               | May have password toggle                |
| `PasswordInput.js`           | Password visibility toggle              |
| `PhoneInput.js`              | Country code selector                   |

#### Layout Components

| File               | Button Types                                    |
| ------------------ | ----------------------------------------------- |
| `UnifiedHeader.js` | Back button, Avatar button, Notification button |
| `CurvedTabBar.js`  | Tab bar buttons                                 |
| `SectionTitle.js`  | TouchableOpacity if present                     |

#### Other

| File                      | Button Types            |
| ------------------------- | ----------------------- |
| `TestNavigationScreen.js` | Test navigation buttons |
| `LanguageTest.js`         | Test buttons            |

### 3. Color Palette Used

```javascript
// From src/theme/index.js
colors.secondary; // Primary CTA background: #861B21
colors.inputBackground; // Tertiary background: #C5B293
colors.bgCream; // Background: #EFE4CC
colors.black; // Dark variant: rgba(0, 0, 0, 1)
colors.white; // Text on dark: rgba(255, 255, 255, 1)
```

---

## Proposed Solution: Unified Button Component

### Component Location

`src/components/ui/Button.js`

### Variant System

#### **Visual Variants** (`variant` prop)

| Variant     | Description                            | Use Case               | Styling                       |
| ----------- | -------------------------------------- | ---------------------- | ----------------------------- |
| `primary`   | Solid secondary background, white text | Main CTAs              | Login, Sign Up, Confirm       |
| `secondary` | Outlined border, secondary text        | Alternative actions    | Guest login, Skip             |
| `tertiary`  | Light/cream background, dark text      | Subtle primary actions | Provider button on Welcome    |
| `link`      | Text-only, optional underline          | Navigation links       | Forgot Password, Sign Up link |
| `social`    | Icon on left, text on right            | Social login           | Google, Facebook login        |
| `icon`      | Circular/rounded, icon only            | Icon buttons           | Favorite, Close, Back         |
| `toggle`    | Selectable with checkbox               | Filter options         | Instrument selection          |

#### **Size Variants** (`size` prop)

| Size     | Height  | Font Size | Padding  | Use Case                   |
| -------- | ------- | --------- | -------- | -------------------------- |
| `small`  | 24-32px | 9-12px    | Compact  | View Ticket, Close buttons |
| `medium` | 40-45px | 14-16px   | Standard | Secondary CTAs             |
| `large`  | 50px    | 18px      | Wide     | Main CTAs (default)        |

#### **State Props**

| Prop       | Type    | Default | Effect                                    |
| ---------- | ------- | ------- | ----------------------------------------- |
| `disabled` | boolean | `false` | Opacity 0.5, no touch interaction         |
| `loading`  | boolean | `false` | Shows ActivityIndicator, disables touch   |
| `selected` | boolean | `false` | For toggle variant - shows selected state |

---

## API Design

### Props Interface

```typescript
interface ButtonProps {
  // Core props
  title?: string | React.ReactNode;
  onPress?: () => void;
  variant?:
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'link'
    | 'social'
    | 'icon'
    | 'toggle';
  size?: 'small' | 'medium' | 'large';

  // State props
  disabled?: boolean;
  loading?: boolean;
  selected?: boolean;

  // Icon props (for social/icon variants)
  icon?: string; // Iconsax icon name
  iconSource?: number; // Image source for custom icons (e.g., Google logo)
  iconPosition?: 'left' | 'right';

  // Styling overrides
  style?: ViewStyle;
  textStyle?: TextStyle;
  activeOpacity?: number;

  // Accessibility
  accessibilityLabel?: string;
  accessibilityHint?: string;

  // Toggle-specific
  showCheckbox?: boolean; // For toggle variant
}
```

### Usage Examples

```jsx
// Primary CTA
<Button variant="primary" title="Login" onPress={handleLogin} loading={isLoading} />

// Secondary action
<Button variant="secondary" title="Continue as Guest" onPress={handleGuest} />

// Tertiary button (Welcome screen style)
<Button variant="tertiary" title="Provider" onPress={handleProvider} />

// Link style
<Button variant="link" title="Forgot Password?" onPress={handleForgot} />

// Social login
<Button
  variant="social"
  title="Continue with Google"
  iconSource={require('../assets/google_logo.png')}
  onPress={handleGoogle}
/>

// Icon only (Favorite)
<Button variant="icon" icon="Heart" onPress={handleFavorite} />

// Icon only (Close)
<Button variant="icon" size="small" icon="CloseCircle" onPress={handleClose} />

// Toggle with checkbox
<Button
  variant="toggle"
  title="Guitar"
  selected={selectedGuitar}
  onPress={() => setSelectedGuitar(!selectedGuitar)}
/>

// Small button (View Ticket)
<Button variant="primary" size="small" title="View Ticket" onPress={handleView} />
```

---

## Implementation Plan

### Phase 1: Create Unified Component

- [ ] Create `src/components/ui/Button.js` with all variants
- [ ] Implement variant styles (primary, secondary, tertiary, link, social, icon, toggle)
- [ ] Implement size styles (small, medium, large)
- [ ] Implement state handling (disabled, loading, selected)
- [ ] Add icon support (Iconsax icons and custom images)

### Phase 2: Backward Compatibility

- [ ] Update `src/components/ui/Buttons.js` to re-export from new Button component
- [ ] Maintain existing component names as aliases

```jsx
// Backward compatibility exports
export { Button as PrimaryButton } from './Button';
export { Button as SecondaryButton } from './Button';
export { Button as GoogleButton } from './Button';
export { Button as LinkButton } from './Button';
```

### Phase 3: Migration

- [ ] Update `src/screens/Auth/login/LoginScreen.js`
- [ ] Update `src/screens/Auth/registration/CreateAccountScreen.js`
- [ ] Update `src/screens/Auth/registration/ProviderTypeScreen.js`
- [ ] Update `src/screens/Auth/registration/SuccessScreen.js`
- [ ] Update `src/screens/Auth/forgotPassword/ForgotPasswordScreen.js`
- [ ] Update `src/screens/Auth/WelcomeScreen/WelcomeScreen.jsx`
- [ ] Update `src/screens/Shared/Events/EventDetailScreen.js`
- [ ] Update `src/components/ui/TicketCard.js`
- [ ] Update `src/components/ui/FilterBottomSheet.js`
- [ ] Update `src/components/ui/BottomSheet.js`
- [ ] Update `src/components/ui/Card.js`
- [ ] Update `src/screens/Customer/Tickets/PaymentScreen.js`

### Phase 4: Testing

- [ ] Test all button variants visually
- [ ] Test disabled state
- [ ] Test loading state
- [ ] Test toggle selection
- [ ] Test icon buttons
- [ ] Test social buttons with images
- [ ] Verify accessibility

---

## Style Definitions

```javascript
// Base styles
const baseStyles = {
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    textAlign: 'center',
  },
};

// Variant styles
const variantStyles = {
  primary: {
    button: {
      backgroundColor: colors.secondary,
      borderRadius: 15,
    },
    text: {
      color: colors.white,
      ...typography.button,
    },
  },
  secondary: {
    button: {
      borderWidth: 1,
      borderColor: colors.secondary,
      borderRadius: 15,
      backgroundColor: 'transparent',
    },
    text: {
      color: colors.secondary,
      ...typography.button,
    },
  },
  tertiary: {
    button: {
      backgroundColor: colors.inputBackground,
      borderRadius: 15,
    },
    text: {
      color: colors.white,
      ...typography.button,
    },
  },
  link: {
    button: {
      backgroundColor: 'transparent',
    },
    text: {
      color: colors.secondary,
      ...typography.bodySmall,
      textDecorationLine: 'underline',
    },
  },
  social: {
    button: {
      flexDirection: 'row',
      backgroundColor: 'transparent',
    },
    text: {
      color: colors.secondary,
      ...typography.bodySmall,
    },
  },
  icon: {
    button: {
      backgroundColor: 'rgba(0, 0, 0, 0.3)',
      borderRadius: 16, // Circular
    },
  },
  toggle: {
    button: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      backgroundColor: colors.inputBackground,
      borderRadius: 12,
      borderWidth: 0.5,
      borderColor: 'rgba(138, 138, 138, 0.16)',
    },
    text: {
      color: colors.loginBackground,
      ...typography.bodySmall,
    },
  },
};

// Size styles
const sizeStyles = {
  small: {
    button: { height: 24, paddingHorizontal: 8 },
    text: { fontSize: 9 },
    icon: { size: 16 },
  },
  medium: {
    button: { height: 45, paddingHorizontal: 16 },
    text: { fontSize: 16 },
    icon: { size: 20 },
  },
  large: {
    button: { height: 50, paddingHorizontal: 24 },
    text: { fontSize: 18 },
    icon: { size: 24 },
  },
};
```

---

## Benefits

1. **Consistency** - All buttons follow the same design system
2. **Maintainability** - Single source of truth for button styling
3. **Flexibility** - Easy to add new variants or sizes
4. **Reduced Code** - Eliminate duplicate TouchableOpacity styles across screens
5. **Theming** - Centralized color/typography management
6. **Accessibility** - Consistent accessibility labels and hints
7. **Testing** - Single component to test instead of scattered implementations

---

## Questions for Discussion

1. **Backward Compatibility**: Should we keep the old `Buttons.js` exports for backward compatibility, or do a full migration?
2. **Additional Variants**: Do we need additional variants?

   - `danger` - For delete/remove actions (red background)
   - `success` - For confirm/success actions (green background)
   - `outline` - Different from secondary (border only, no background)

3. **Icon Support**: Should icon buttons support both Iconsax icons and image assets (like Google logo)?

4. **Animation**: Should we add press animation/scale effect to buttons?

---

## Timeline Estimate

| Phase                           | Duration      |
| ------------------------------- | ------------- |
| Phase 1: Create Component       | 2-3 hours     |
| Phase 2: Backward Compatibility | 30 minutes    |
| Phase 3: Migration              | 2-3 hours     |
| Phase 4: Testing                | 1 hour        |
| **Total**                       | **5-7 hours** |

---

## Status

- [x] Not Started
- [x] In Progress
- [x] Completed

---

## Implementation Log

### Phase 1: Component Created ✅

- Created `src/components/ui/Button.js` with 7 variants
- Variants: `primary`, `secondary`, `tertiary`, `link`, `social`, `icon`, `toggle`
- Sizes: `small`, `medium`, `large`
- States: `disabled`, `loading`, `selected`

### Phase 2: Backward Compatibility ✅

- Updated `src/components/ui/Buttons.js` to use unified Button component
- Existing components (`PrimaryButton`, `SecondaryButton`, `GoogleButton`, `LinkButton`) still work
- Added `@deprecated` JSDoc tags to encourage migration

### Phase 3: Migration Status

#### ✅ Migrated Files (Using Unified Button)

| File                                                     | Buttons Migrated                     | Variants Used           |
| -------------------------------------------------------- | ------------------------------------ | ----------------------- |
| `src/components/ui/Button.js`                            | Core component                       | All variants            |
| `src/components/ui/Buttons.js`                           | Backward compatibility layer         | Re-exports Button       |
| `src/screens/Auth/WelcomeScreen/WelcomeScreen.jsx`       | Customer, Provider, Language buttons | PRIMARY, TERTIARY, LINK |
| `src/components/ui/FilterBottomSheet.js`                 | Close, Toggle, Apply buttons         | ICON, TOGGLE, PRIMARY   |
| `src/components/ui/Card.js`                              | Favorite heart button                | ICON                    |
| `src/components/ui/TicketCard.js`                        | View Ticket button                   | SECONDARY (small)       |
| `src/components/layout/UnifiedHeader.js`                 | Back, Avatar, Notification buttons   | ICON                    |
| `src/components/layout/SectionTitle.js`                  | See All button                       | LINK                    |
| `src/components/ui/SectionHeader.js`                     | View All button                      | LINK                    |
| `src/components/ui/BottomSheet.js`                       | Close button                         | ICON                    |
| `src/components/ui/EventCarousel.js`                     | Buy Ticket, View Details buttons     | SECONDARY, PRIMARY      |
| `src/components/ui/MediaCarousel.js`                     | Share, Favorite overlay buttons      | ICON                    |
| `src/components/ui/LanguageBottomSheet.js`               | Back button                          | ICON                    |
| `src/components/ui/SelectDayBottomSheet.js`              | Next button                          | PRIMARY                 |
| `src/components/ui/WriteReviewBottomSheet.js`            | Back, Save buttons                   | ICON, PRIMARY           |
| `src/components/ui/SearchBottomSheet.js`                 | Back button                          | ICON                    |
| `src/components/ui/SocialMediaBottomSheet.js`            | Back button                          | ICON                    |
| `src/components/ui/ContactUsBottomSheet.js`              | Back button                          | ICON                    |
| `src/components/ui/SelectTicketBottomSheet.js`           | Continue button                      | PRIMARY                 |
| `src/components/ui/PasswordInput.js`                     | Password visibility toggle           | ICON                    |
| `src/components/ui/Toast.js`                             | Close button                         | ICON                    |
| `src/components/ui/PhoneInput.js`                        | Country code selector                | LINK                    |
| `src/screens/Shared/Events/EventDetailScreen.js`         | Buy Ticket button                    | PRIMARY                 |
| `src/screens/Shared/Profile/ProfileScreen.js`            | Edit button                          | LINK                    |
| `src/screens/Shared/Profile/ProfileEditScreen.js`        | Change Password, Save buttons        | LINK, PRIMARY           |
| `src/screens/Auth/forgotPassword/ResetPasswordScreen.js` | Password visibility toggles          | ICON                    |

#### ⏳ Pending Migration (Still Using TouchableOpacity)

**Screens:**

| File                                                   | Button Types to Migrate       | Suggested Variants              |
| ------------------------------------------------------ | ----------------------------- | ------------------------------- |
| `src/screens/Customer/Search/SearchScreen.js`          | Search inputs                 | LINK, ICON                      |
| `src/screens/Customer/Home/HomeScreen.js`              | Avatar, Notification buttons  | ICON (handled by UnifiedHeader) |
| `src/screens/Customer/Tickets/TicketDetailScreen.js`   | Open Map button               | SECONDARY                       |
| `src/screens/Customer/Tickets/OrderSummaryScreen.js`   | Apply button                  | LINK                            |
| `src/screens/Customer/Tickets/PaymentScreen.js`        | Card selection                | TOGGLE                          |
| `src/screens/Customer/Tickets/AddNewCardScreen.js`     | Card type selection           | TOGGLE                          |
| `src/screens/Customer/Tickets/SelectTicketScreen.js`   | Seat, Ticket, Confirm buttons | TOGGLE, PRIMARY                 |
| `src/screens/Shared/Services/ServicesScreen.js`        | Filter, Category, View All    | ICON, TOGGLE, LINK              |
| `src/screens/Shared/Services/ServicesFilterScreen.js`  | Filter button                 | ICON                            |
| `src/screens/Shared/Services/ServiceDetailScreen.js`   | Action, Review, WhatsApp      | ICON, PRIMARY                   |
| `src/screens/Shared/Events/EventsScreen.js`            | Category, View All            | TOGGLE, LINK                    |
| `src/screens/Shared/Events/EventsFilterScreen.js`      | Filter button                 | ICON                            |
| `src/screens/Auth/registration/CreateAccountScreen.js` | Checkbox agreement            | TOGGLE                          |
| `src/screens/Test/TestNavigationScreen.js`             | Test buttons                  | PRIMARY                         |

**Components (Skipped - Specialized Patterns):**

| File                                    | Reason to Skip                          |
| --------------------------------------- | --------------------------------------- |
| `src/components/layout/CurvedTabBar.js` | Specialized tab bar with image overlays |
| `src/components/ui/Dropdown.js`         | Inline expansion dropdown component     |

### Phase 4: Testing (Pending)

- Run app and verify all button variants render correctly

### Phase 4: Testing (Pending)

- Run app and verify all button variants render correctly
