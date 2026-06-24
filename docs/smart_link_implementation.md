# Smart Link Implementation Guide (App Sharing)

## What is a Smart Link?
A Smart Link (or Deferred Deep Link) is a single URL that automatically routes users to the correct platform based on their device.
- **iOS User clicks ->** Gets sent to Apple App Store
- **Android User clicks ->** Gets sent to Google Play Store
- **Desktop User clicks ->** Gets sent to your website/landing page

***

## Recommended Service: Branch.io
Branch is the industry standard for this. It's free for basic use and highly reliable. `Firebase Dynamic Links` used to be the alternative, but Google is shutting it down, so Branch is the way to go.

### Step 1: Set up Branch
1. Create a free account at [Branch.io](https://branch.io/).
2. In the Branch Dashboard, go to **Configuration**.
3. Add your App Store (iOS) and Play Store (Android) URIs.
4. Set up a fallback URL (e.g., your website's home page) for users clicking the link on a desktop computer.

### Step 2: Generate the Link
Once configured, Branch will give you a short link (e.g., `https://beatfan.app.link/download`). You can use this exact link anywhere—marketing emails, social media bios, and inside your React Native app.

### Step 3: Implement in React Native
When you're ready to add the code, you'll use React Native's native `Share` API with your new Branch link.

```javascript
import { Share } from 'react-native';

const handleShareApp = async () => {
  try {
    const message = `Check out Beat Fan! It's an amazing app. Download it here: https://beatfan.app.link/download`;

    await Share.share({
      message,
      title: 'Share Beat Fan',
      // 'url' property below is strictly for iOS formatting optimizations
      url: 'https://beatfan.app.link/download' 
    });
  } catch (error) {
    console.error('Error sharing app:', error);
  }
};
```

***

## Alternative: Build It Yourself (Self-Hosted)
If you do not want to rely on a third-party service like Branch, you can achieve the exact same effect by setting up a simple landing page on your own website domain (e.g., `https://beatfan.com/share`). 

You would share that URL, and the webpage would run a tiny bit of JavaScript to immediately redirect the user depending on their device.

### The Self-Hosted Script
If you put this inside the `<head>` of your website's `/share` HTML page, it will automatically route mobile users:

```html
<script>
  // Quick device detection
  var userAgent = navigator.userAgent || navigator.vendor || window.opera;

  // iOS detection
  if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
      window.location.href = "https://apps.apple.com/app/your-ios-app-id";
  }
  // Android detection
  else if (/android/i.test(userAgent)) {
      window.location.href = "https://play.google.com/store/apps/details?id=com.beatfan.app";
  }
  // Desktop/Other fallback (Keep them on the landing page)
  else {
      // You can redirect to your main homepage or display download buttons here
  }
</script>
```

### Self-Hosted React Native Implementation
```javascript
const handleShareApp = async () => {
    // You just share your own custom link now
    const message = `Check out Beat Fan! Download here: https://beatfan.com/share`;
    await Share.share({ message });
};
```

### Summary of which to pick later:
- Choose **Branch.io** if you care about tracking analytics (e.g., seeing exactly how many people installed the app because of the link) or passing deep-link data (e.g. taking them to a specific event page inside the app right after they install it). 
- Choose the **Self-Hosted** route if you just want a dead-simple, 100% free solution with zero external dependencies.
