/**
 * useNumberPicker Hook
 * Custom hook for number picker logic
 */

import { useState, useCallback } from 'react';

/**
 * Custom hook for managing number picker state
 * @param {number} initialValue - Initial value
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @param {number} step - Step value
 * @returns {object} Number picker state and functions
 */
export const useNumberPicker = (
  initialValue = 0,
  min = 0,
  max = 100,
  step = 1,
) => {
  const [value, setValue] = useState(initialValue);

  /**
   * Increment value
   */
  const increment = useCallback(() => {
    setValue(prev => {
      const newValue = prev + step;
      return newValue <= max ? newValue : max;
    });
  }, [max, step]);

  /**
   * Decrement value
   */
  const decrement = useCallback(() => {
    setValue(prev => {
      const newValue = prev - step;
      return newValue >= min ? newValue : min;
    });
  }, [min, step]);

  /**
   * Set specific value
   * @param {number} newValue - Value to set
   */
  const setValueDirect = useCallback(
    newValue => {
      if (newValue >= min && newValue <= max) {
        setValue(newValue);
      }
    },
    [min, max],
  );

  /**
   * Reset to initial value
   */
  const reset = useCallback(() => {
    setValue(initialValue);
  }, [initialValue]);

  return {
    value,
    increment,
    decrement,
    setValue: setValueDirect,
    reset,
    min,
    max,
    step,
  };
};

export default useNumberPicker;
