import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { useNavigation } from '@react-navigation/native';
import { colors, typography, Card, Calendar, CardAdd, spacing, wp, hp, fontSize, borderRadius } from '../../../theme';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { PrimaryButton } from '../../../components/ui/Buttons';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import { useTranslation } from '../../../hooks/useTranslation';

const AddNewCardScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [selectedCardType, setSelectedCardType] = useState('visa');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleConfirm = () => {
    // Save card and navigate back
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <UnifiedHeader
        title={t('payment.addNewCard')}
        showBackButton={true}
        onBackPress={handleBackPress}
        backgroundColor={colors.bgCream}
        titleColor={colors.loginBackground}
      />

      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        excludeBottomSafeArea
      >
        {/* Card Type Selection */}
        <View style={styles.cardTypeContainer}>
          {/* Visa */}
          <TouchableOpacity
            style={[
              styles.cardTypeBox,
              selectedCardType === 'visa' && styles.cardTypeBoxSelected,
            ]}
            onPress={() => setSelectedCardType('visa')}
          >
            <FastImage
              source={require('../../../assets/visa.png')}
              style={styles.visaLogo}
              resizeMode={FastImage.resizeMode.contain}
            />
          </TouchableOpacity>

          {/* MasterCard */}
          <TouchableOpacity
            style={[
              styles.cardTypeBox,
              selectedCardType === 'mastercard' && styles.cardTypeBoxSelected,
            ]}
            onPress={() => setSelectedCardType('mastercard')}
          >
            <FastImage
              source={require('../../../assets/mastercard.png')}
              style={styles.mastercardLogo}
              resizeMode={FastImage.resizeMode.contain}
            />
          </TouchableOpacity>
        </View>

        {/* Card Number */}
        <View style={styles.inputWrapper}>
          <Text style={styles.inputLabel}>{t('payment.cardNumber')}</Text>
          <View style={styles.inputContainer}>
            <Card size={20} variant="Bold" color={colors.inputText} />
            <TextInput
              style={styles.input}
              value={cardNumber}
              onChangeText={setCardNumber}
              placeholder="1234 5678 9012 3456"
              placeholderTextColor={colors.inputText}
              keyboardType="numeric"
              maxLength={19}
            />
          </View>
        </View>

        {/* Expiry Date */}
        <View style={styles.inputWrapper}>
          <Text style={styles.inputLabel}>{t('payment.expiryDate')}</Text>
          <View style={styles.inputContainer}>
            <Calendar size={20} variant="Bold" color={colors.inputText} />
            <TextInput
              style={styles.input}
              value={expiryDate}
              onChangeText={setExpiryDate}
              placeholder="MM/YY"
              placeholderTextColor={colors.inputText}
              keyboardType="numeric"
              maxLength={5}
            />
          </View>
        </View>

        {/* CVV */}
        <View style={styles.inputWrapper}>
          <Text style={styles.inputLabel}>{t('payment.cvv')}</Text>
          <View style={styles.inputContainer}>
            <CardAdd size={20} variant="Bold" color={colors.inputText} />
            <TextInput
              style={styles.input}
              value={cvv}
              onChangeText={setCvv}
              placeholder="123"
              placeholderTextColor={colors.inputText}
              keyboardType="numeric"
              maxLength={4}
              secureTextEntry
            />
          </View>
        </View>
      </AutoScrollView>

      {/* Confirm Button */}
      <View style={styles.bottomContainer}>
        <PrimaryButton
          title={t('common.confirm')}
          onPress={handleConfirm}
          style={styles.confirmButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: spacing(16),
    paddingHorizontal: spacing(24),
  },
  // Card Type Selection
  cardTypeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing(16),
    marginBottom: spacing(24),
  },
  cardTypeBox: {
    width: wp(70),
    height: hp(42),
    backgroundColor: colors.white,
    borderRadius: borderRadius(8),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.11,
    shadowRadius: 14,
    elevation: 4,
  },
  cardTypeBoxSelected: {
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  visaLogo: {
    width: wp(63),
    height: hp(18),
  },
  mastercardLogo: {
    width: wp(48),
    height: hp(28),
  },
  // Input Fields
  inputWrapper: {
    marginBottom: spacing(16),
  },
  inputLabel: {
    ...typography.bodySmall,
    color: colors.inputText,
    marginBottom: spacing(8),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: hp(49),
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    paddingHorizontal: spacing(12),
  },
  input: {
    flex: 1,
    height: hp(49),
    ...typography.bodySmall,
    color: colors.inputText,
    marginLeft: spacing(10),
  },
  // Bottom Container
  bottomContainer: {
    paddingHorizontal: spacing(24),
    paddingVertical: spacing(16),
    paddingBottom: spacing(34),
  },
  confirmButton: {
    width: '100%',
  },
});

export default AddNewCardScreen;
