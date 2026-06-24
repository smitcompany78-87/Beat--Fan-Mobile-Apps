# Toast Component Usage Guide

## Overview
The Toast component provides a consistent way to display success messages throughout the app with predefined scenarios.

## Available Toast Types

### 1. Sign Up Success
```javascript
import { useToast } from '../hooks/useToast';

const { showSignupSuccess } = useToast();

// Usage
showSignupSuccess();
```
**Displays:**
- Title: "Account Created"
- Message: "Your account has been created successfully."

### 2. Login Success
```javascript
import { useToast } from '../hooks/useToast';

const { showLoginSuccess } = useToast();

// Usage
showLoginSuccess();
```
**Displays:**
- Title: "Login Successful"
- Message: "You're logged in successfully."

### 3. Reset Code Sent
```javascript
import { useToast } from '../hooks/useToast';

const { showCodeSent } = useToast();

// Usage
showCodeSent();
```
**Displays:**
- Title: "Reset Link Sent"
- Message: "Reset link sent on your number."

## Generic Usage

You can also use the generic `showToast` method with the type parameter:

```javascript
import { useToast } from '../hooks/useToast';

const { showToast } = useToast();

// Usage
showToast('signup');    // Shows signup success
showToast('login');     // Shows login success
showToast('sentCode');  // Shows reset code sent
```

## Complete Example in a Screen

```javascript
import React from 'react';
import { View, Button } from 'react-native';
import { useToast } from '../hooks/useToast';

const LoginScreen = () => {
  const { showLoginSuccess } = useToast();

  const handleLogin = async () => {
    // Your login logic here
    try {
      await performLogin();
      showLoginSuccess(); // Show success toast
      navigateToHome();
    } catch (error) {
      // Handle error
    }
  };

  return (
    <View>
      <Button 
        title="Login" 
        onPress={handleLogin} 
      />
    </View>
  );
};

export default LoginScreen;
```

## Styling

The Toast component uses theme colors defined in `src/theme/index.js`:

- `colors.toastBackground`: #EFE4CC (beige background)
- `colors.toastTitle`: #861B21 (primary red for title)
- `colors.toastMessage`: #2E2E2E (dark gray for message)

## Animation

The Toast component includes:
- Fade in/out animation (300ms duration)
- Slide down from top animation
- Auto-hide after 3 seconds
- Manual hide with `hideToast()` method

## Component Structure

```
src/
├── components/
│   ├── ui/
│   │   └── Toast.js          # Main Toast component
│   └── ToastContainer.js     # Global toast wrapper
├── hooks/
│   └── useToast.js           # Toast hook
├── context/
│   └── AppContext.js          # Toast state management
└── theme/
    └── index.js              # Toast colors
```

The Toast component is already integrated globally in `App.jsx`, so you can use it in any screen by importing the `useToast` hook.
