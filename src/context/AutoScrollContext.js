import React, { createContext, useContext, useRef, useCallback } from 'react';

/**
 * AutoScrollContext - Provides scroll functionality to nested inputs
 * 
 * This allows any input inside AutoScrollView to automatically scroll
 * into view when focused, without manual configuration.
 */
const AutoScrollContext = createContext(null);

export const useAutoScroll = () => useContext(AutoScrollContext);

/**
 * AutoScrollProvider - Wrap your scroll view with this
 */
export const AutoScrollProvider = ({ scrollRef, scrollY = 0, children }) => {
  const contextValue = {
    scrollRef,
    scrollToView: useCallback((inputRef, extraHeight = 20) => {
      if (!scrollRef?.current || !inputRef?.current) return;

      // Small delay to let keyboard appear
      setTimeout(() => {
        inputRef.current.measureInWindow((x, y, width, height) => {
          const { Dimensions } = require('react-native');
          const windowHeight = Dimensions.get('window').height;
          
          // Input's bottom edge position on screen
          const inputBottomOnScreen = y + height;
          
          // Keyboard top position (where visible area ends)
          const keyboardHeight = 320;
          const keyboardTop = windowHeight - keyboardHeight - extraHeight;

          // If input is behind keyboard, scroll down to bring it into view
          if (inputBottomOnScreen > keyboardTop) {
            const scrollAmount = inputBottomOnScreen - keyboardTop;
            const newScrollY = scrollY + scrollAmount;
            scrollRef.current.scrollTo({
              y: newScrollY,
              animated: true
            });
          }
        });
      }, 100);
    }, [scrollRef, scrollY]),
  };

  return (
    <AutoScrollContext.Provider value={contextValue}>
      {children}
    </AutoScrollContext.Provider>
  );
};

export default AutoScrollContext;
