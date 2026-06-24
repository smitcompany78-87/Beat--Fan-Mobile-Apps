import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, CloseCircle } from '../../theme';
import { wp, hp } from '../../utils/responsive';

const FilterChip = ({ label, onRemove }) => {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{String(label)}</Text>
      {onRemove && (
        <TouchableOpacity onPress={onRemove} hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}>
          <CloseCircle size={16} color={colors.black} variant="Linear" />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    paddingHorizontal: wp(10),
    paddingVertical: hp(6),
    borderRadius: 20,
  },
  chipText: {
    ...typography.caption,
    color: colors.black,
    marginRight: wp(6),
  },
});

export default FilterChip;
