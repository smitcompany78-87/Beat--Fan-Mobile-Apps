import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Modal,
} from 'react-native';
import { colors, typography } from '../../theme';
import { wp, hp } from '../../utils/responsive';

/**
 * KebabMenu Component
 * Reusable three-dot menu dropdown component
 *
 * @param {boolean} visible - Whether the menu is visible
 * @param {Function} onClose - Callback when menu should close
 * @param {Array} items - Array of menu items with { label, onPress, color }
 * @param {Object} style - Additional styles for the menu container
 * @param {Object} position - Position styles { top, right, bottom, left }
 */
const KebabMenu = ({ visible, onClose, items = [], style, position }) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={[styles.menuDropdown, position, style]}
          onPress={e => e.stopPropagation()}
        >
          {items.map((item, index) => (
            <React.Fragment key={item.label || index}>
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  item.onPress?.();
                  onClose?.();
                }}
              >
                <Text
                  style={[
                    styles.menuItemText,
                    item.color && { color: item.color },
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
              {index < items.length - 1 && <View style={styles.menuDivider} />}
            </React.Fragment>
          ))}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

/**
 * KebabMenuButton Component
 * The three-dot trigger button for the menu
 *
 * @param {Function} onPress - Callback when button is pressed (receives button position)
 * @param {Object} style - Additional styles
 */
export const KebabMenuButton = ({ onPress, style }) => {
  const buttonRef = useRef(null);

  const handlePress = () => {
    if (buttonRef.current) {
      buttonRef.current.measureInWindow((x, y, width, height) => {
        onPress?.({ x, y, width, height });
      });
    }
  };

  return (
    <View style={styles.menuColumn}>
      <TouchableOpacity
        ref={buttonRef}
        style={[styles.menuButton, style]}
        onPress={handlePress}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <View style={styles.kebabVertical}>
          <View style={styles.kebabDot} />
          <View style={styles.kebabDot} />
          <View style={styles.kebabDot} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  menuColumn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuButton: {
    padding: wp(4),
  },
  kebabVertical: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    gap: 3,
  },
  kebabDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.black,
    opacity: 1,
  },
  menuDropdown: {
    position: 'absolute',
    right: wp(14),
    backgroundColor: colors.bgCream,
    borderRadius: 8,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 100,
    minWidth: wp(100),
  },
  menuItem: {
    paddingVertical: hp(12),
    paddingHorizontal: wp(16),
  },
  menuItemText: {
    ...typography.medium,
    fontSize: 14,
    color: colors.inputText,
  },
  menuDivider: {
    height: 1,
    backgroundColor: colors.inputBackground,
  },
});

export default KebabMenu;
