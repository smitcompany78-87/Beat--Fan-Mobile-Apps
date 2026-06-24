# Skeleton Types

This document explains the two skeleton-loading patterns used in the app so another agent can reproduce either one consistently.

---

## 1) Static Skeleton Style (SubscriptionScreen pattern)

### Where it exists
- `src/screens/Auth/registration/SubscriptionScreen.js`
- Component: `SubscriptionCardSkeleton`

### Visual behavior
- No animation.
- Uses fixed placeholder blocks to represent final layout.

### Technical pattern
- Plain `View` blocks with dedicated skeleton styles.
- No `Animated`, no `LinearGradient`.

### Example structure
```jsx
const Skeleton = () => (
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
```

### Typical style traits
- Parent card keeps same radius/background as real card.
- Skeleton blocks use translucent neutral tones.
- Width/height vary to mimic hierarchy of final content.

### Pros / Cons
- Pros: simple, fast to implement.
- Cons: flatter UX, less premium than shimmer.

---

## 2) Shimmer Skeleton Style (Service/Provider/ProfileSetup pattern)

### Where it exists
- `src/components/ui/ServiceCard.js` (`ServiceCardSkeleton`)
- `src/components/ui/ProviderCard.js` (`ProviderCardSkeleton`)
- `src/components/ui/NotificationItem.js` (`NotificationItemSkeleton`)
- `src/screens/Auth/registration/ProfileSetupScreen.js` (screen-level skeleton)

### Visual behavior
- Animated shimmer sweep moving left-to-right.
- Clear loading feedback and modern look.

### Technical pattern
1. Create `Animated.Value(0)`.
2. Run `Animated.loop(Animated.timing(...))`.
3. Interpolate to `translateX` (negative to positive).
4. Render base skeleton container with `overflow: 'hidden'`.
5. Render moving `LinearGradient` highlight inside it.

### Canonical shimmer block
```jsx
const SkeletonBlock = ({ style }) => {
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(shimmer, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
    );
    animation.start();
    return () => animation.stop();
  }, [shimmer]);

  const translateX = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [-wp(220), wp(220)],
  });

  return (
    <View style={[styles.skeletonBlockBase, style]}>
      <Animated.View
        pointerEvents="none"
        style={[styles.skeletonShimmerTrack, { transform: [{ translateX }] }]}
      >
        <LinearGradient
          colors={[
            'rgba(255,255,255,0)',
            'rgba(255,255,255,0.34)',
            'rgba(255,255,255,0)',
          ]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.skeletonShimmerGradient}
        />
      </Animated.View>
    </View>
  );
};
```

### Base shimmer styles
```js
skeletonBlockBase: {
  backgroundColor: 'rgba(228, 214, 188, 0.34)',
  borderRadius: 4,
  overflow: 'hidden',
  position: 'relative',
},
skeletonShimmerTrack: {
  position: 'absolute',
  top: 0,
  bottom: 0,
  width: wp(96),
},
skeletonShimmerGradient: { flex: 1 },
```

---

## Core Rule (important)

### Skeletonize only dynamic content
- API/user-provided values should shimmer.

### Keep fixed labels as real text
- Do **not** skeletonize hardcoded/static labels.
- Examples of text kept real in skeleton state:
  - `Profile Setup`
  - `Service Name`
  - `Category`
  - `Status`

This keeps loading UI believable and cleaner.

---

## When to choose each style

### Use Static Skeleton when
- Quick/simple screen.
- Low UX priority.
- No need for animated feedback.

### Use Shimmer Skeleton when
- High-visibility screen.
- Card-heavy content.
- Better perceived performance is desired.

---

## Reusable brief for another agent

> Implement skeletons in one of two styles:
> 1) Static skeleton (SubscriptionScreen pattern): plain placeholder Views, no animation.
> 2) Shimmer skeleton (Service/Provider/ProfileSetup pattern): Animated loop + LinearGradient sweep inside base skeleton blocks.
>
> Keep hardcoded/static labels as real text (not skeleton). Skeletonize only dynamic API/user content.
>
> Match spacing, sizes, and border radius to real UI so skeleton mirrors final layout.
