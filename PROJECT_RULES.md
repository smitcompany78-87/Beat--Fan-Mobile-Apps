# React Native Coding Standards & Best Practices

## Component Development Rules

### 1. Reusability First

**ALWAYS** check if a similar component already exists before creating a new one.

**Common UI Components to check for:**

- Input components (PhoneInput, PasswordInput, IconInput, FormField)
- Button components (PrimaryButton, SecondaryButton, GradientButton)
- Layout components (AutoScrollView, Container, Card, ScrollView)
- Display components (Avatar, Badge, LoadingSpinner, Header)

**Before creating a new component:**

1. Check your components directory (usually `src/components/` or `components/`)
2. Search for similar functionality
3. If similar exists, extend/modify it instead of duplicating
4. Only create new if genuinely unique functionality is needed

### 2. No Hardcoded Colors

**NEVER** hardcode colors in component files. Always use theme colors.

**How to handle colors:**

1. **Check if color exists in theme first:**

   ```javascript
   import { colors } from '../theme'; // or your theme path

   // Use existing colors
   colors.primary; // Primary brand color
   colors.secondary; // Secondary accent
   colors.background; // Background colors
   colors.surface; // Surface/container colors
   colors.text; // Primary text color
   colors.textSecondary; // Secondary text color
   colors.white; // White
   colors.black; // Black
   ```

2. **If color doesn't exist:**
   - Add it to your theme file (usually `theme/index.js` or similar)
   - Use descriptive naming
   - Document what it's for

**Examples:**

```javascript
// ❌ BAD - Hardcoded color
const styles = StyleSheet.create({
  input: {
    backgroundColor: '#C5B293', // Never do this
  },
});

// ✅ GOOD - Using theme
const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.surface,
  },
});
```

### 3. Component Structure Pattern

**When creating a new reusable component:**

```javascript
/**
 * ComponentName Component
 * Brief description of what it does
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../theme'; // Import your theme

const ComponentName = ({
  // Required props
  value,
  onChangeText,

  // Optional props with defaults
  placeholder = '',
  style,
  backgroundColor = colors.surface, // Use theme colors as defaults
}) => {
  return <View style={[styles.container, style]}>{/* Implementation */}</View>;
};

const styles = StyleSheet.create({
  container: {
    // Use theme colors and spacing
    backgroundColor: colors.surface,
    padding: spacing.md,
  },
});

export default ComponentName;
```

### 4. Screen Component Guidelines

**When building screen components:**

1. **Import reusable components:**

   ```javascript
   import { Input, Button, Container } from '../components';
   ```

2. **Use theme for all styling:**

   ```javascript
   import { colors, typography, spacing } from '../theme';
   ```

3. **Don't recreate what already exists** - Use existing components instead of building from scratch

4. **Keep screen components focused on:**
   - State management
   - Navigation logic
   - Business logic
   - Data fetching

### 5. Directory Structure (Recommended)

```
src/
├── components/
│   ├── ui/         # Reusable UI components
│   └── layout/     # Layout components
├── screens/        # Screen components
├── theme/          # All colors, typography, spacing
├── utils/          # Helper functions
├── hooks/          # Custom hooks
├── services/       # API services
└── navigation/     # Navigation setup
```

### 6. Theme Structure (Recommended)

```javascript
// theme/index.js
export const colors = {
  // Brand colors
  primary: '#your-brand-color',
  secondary: '#your-secondary-color',

  // Neutral colors
  white: '#FFFFFF',
  black: '#000000',
  gray: '#6B7280',

  // Background colors
  background: '#F8FAFB',
  surface: '#FFFFFF',

  // Text colors
  text: '#1F2937',
  textSecondary: '#6B7280',

  // Status colors
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
};

export const typography = {
  h1: { fontSize: 32, fontWeight: 'bold' },
  h2: { fontSize: 24, fontWeight: 'bold' },
  body: { fontSize: 16, fontWeight: 'normal' },
  caption: { fontSize: 12, fontWeight: 'normal' },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};
```

## Quick Checklist

Before submitting code:

- [ ] No hardcoded colors (use theme)
- [ ] No duplicate components (check components folder)
- [ ] All new colors/styles added to theme
- [ ] Using theme typography and spacing
- [ ] Component has proper JSDoc comment
- [ ] Props have default values where appropriate
- [ ] Components accept `style` prop for customization
- [ ] Follow consistent naming conventions

## Responsive Design

**Use responsive utilities for cross-device compatibility:**

```javascript
// Option 1: Import from utils (if responsive.js exists)
import { wp, hp, fontSize, spacing, borderRadius } from '../utils/responsive';

// Option 2: Custom responsive hook
import { useResponsive } from '../hooks/useResponsive';
const { wp, hp, fontSize } = useResponsive();

const styles = StyleSheet.create({
  container: {
    width: wp(300), // Responsive width
    height: hp(200), // Responsive height
    padding: spacing(16), // Responsive spacing
    borderRadius: borderRadius(12), // Responsive border radius
  },
  text: {
    fontSize: fontSize(16), // Responsive font size
  },
});
```

**Common Responsive Functions:**

- `wp(size)` - Scale width based on screen base dimensions
- `hp(size)` - Scale height based on screen base dimensions
- `fontSize(size)` - Responsive font size with pixel ratio handling
- `spacing(size)` - Responsive spacing utilities
- `borderRadius(size)` - Responsive border radius

**Device Detection (if available):**

- `isSmallDevice` / `isLargeDevice` - Screen size booleans
- `screenWidth` / `screenHeight` - Current dimensions

**Note:** Adjust base dimensions and implementation according to your project's design specifications.

## Header and AutoScrollView Architecture

### 7. Header + AutoScrollView Pattern

**ALWAYS place Header OUTSIDE AutoScrollView** - This is the industry standard:

```javascript
const Screen = () => {
  return (
    <View style={styles.container}>
      {/* Fixed Header - handles top safe area only */}
      <Header title="Screen Title" style={styles.header} />

      {/* Scrollable Content - handles everything else */}
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* All screen content here */}
      </AutoScrollView>
    </View>
  );
};
```

**Header Component Responsibilities:**

- **Top safe area padding ONLY** - no horizontal padding
- **Fixed positioning** - stays visible during scroll
- **No bottom margin** - let AutoScrollView handle spacing
- **Clean styling** - minimal, focused on navigation

**AutoScrollView Component Responsibilities:**

- **Scrollable content** - all screen sections
- **Horizontal padding** - consistent 24px for all content
- **Top padding** - spacing below fixed header (20px)
- **Bottom spacing** - clearance for tab bars (100px)
- **Safe areas** - bottom, left, right handling

**Why This Pattern Works:**

- Clean separation of concerns
- No padding conflicts between header and content
- Header stays visible while scrolling
- Consistent spacing across all screens
- Better performance and user experience

**Common Mistakes to Avoid:**

- ❌ Header inside AutoScrollView (causes scroll issues)
- ❌ Header with horizontal padding (duplicates AutoScrollView padding)
- ❌ AutoScrollView with top safe area (conflicts with Header)


### Theme Usage Guidelines
- Always use theme.spacing() for dimensional values
- Conversion table:
  - 4px = spacing(0.5)
  - 8px = spacing(1)
  - 16px = spacing(2)
  - 24px = spacing(3)
- Never use hardcoded numbers or legacy Spacing constants


## Questions?

When in doubt:

1. Check existing code in `src/components/`
2. Refer to your theme file for available styles
3. Follow the pattern of existing components
4. Prioritize reusability over duplication
5. Use Header + AutoScrollView pattern for all screens
