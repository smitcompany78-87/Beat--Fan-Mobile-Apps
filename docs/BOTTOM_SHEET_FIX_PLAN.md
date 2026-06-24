# Bottom Sheet Architecture Fix

This plan refactors the bottom sheet architecture to fix critical bugs and make all content components consistent with proper open/close functionality.

## Critical Issues Found (from console logs)

1. **Browse modal not opening** - "BottomSheet ref is not available or already open" error
2. **All modals opening when clicking language** - State management bug causing multiple sheets to open
3. **Sheets don't reopen after backdrop dismiss** - `isOpen` state not resetting properly
4. **Wrong API usage** - Code calls `present()`/`dismiss()` but BottomSheetModal uses `snapToIndex()`/`close()`
5. **ContactContent back button non-functional** - Button has no onPress handler
6. **Inconsistent onClose handling** - Some content components receive onClose, others don't

## Root Causes

1. **API mismatch**: Screens call `ref.current.present()` but BottomSheetModal ref has `snapToIndex()`, not `present()`
2. **State desync**: `isOpen` state not updated when sheet is dismissed by backdrop press
3. **Multiple refs sharing state**: The internal `isOpen` state is per-component but refs are shared across instances
4. **Missing onClose in ContactContent**: Can't close the sheet from within

## Changes Required

### 1. ConfigurableBottomSheet.js (CRITICAL FIXES)
- Remove `present()`/`dismiss()` from useImperativeHandle - replace with `snapToIndex(0)` and `close()`
- Fix `isOpen` state to properly sync with BottomSheetModal's actual state
- Use `onChange` callback from BottomSheetModal to track open/close state
- Remove `isMounted` state (unnecessary)
- Remove `sheetType` state (use prop directly)
- Remove unused `visible` prop
- Ensure all content components receive `onClose` callback
- Fix the logic that prevents reopening after backdrop dismiss

### 2. ContactContent.js
- Add `onClose` prop
- Add onPress handler to back button to call onClose
- Remove unused Button component from header (replace with TouchableOpacity)

### 3. SocialMediaContent.js
- Verify onClose works correctly (already has it)

### 4. LanguageContent.js
- Verify onClose works correctly (already has it)

### 5. FilterContent.js
- Add close button in header
- Ensure onApply can optionally close the sheet via callback

### 6. SearchContent.js
- Add close button in header

### 7. bottomSheetConfig.js
- Update configs to ensure consistency
- Remove any redundant settings

## Implementation Order

1. Fix ConfigurableBottomSheet API and state management (CRITICAL - fixes all 3 console errors)
2. Fix ContactContent - add onClose and fix back button
3. Fix FilterContent - add close mechanism
4. Fix SearchContent - add close button
5. Verify SocialMediaContent and LanguageContent work correctly
6. Update bottomSheetConfig if needed
7. Test all usage patterns across screens
