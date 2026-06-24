import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { useNavigation } from '@react-navigation/native';
import { colors, typography, Card, spacing, wp, hp, fontSize, borderRadius } from '../../../theme';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { PrimaryButton } from '../../../components/ui/Buttons';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import Button, { BUTTON_VARIANTS } from '../../../components/ui/Button';
import { useTranslation } from '../../../hooks/useTranslation';

// Mock saved cards data
const savedCards = [
  {
    id: '1',
    lastFourDigits: '1234',
    cardType: 'visa',
  },
  {
    id: '2',
    lastFourDigits: '5678',
    cardType: 'visa',
  },
];

const PaymentScreen = ({ route }) => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const { selectedSeats, totalAmount, ticketClass } = route.params || {};

  const cards = savedCards;

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleCardSelect = card => {
    // Navigate to Order Summary screen with selected card
    navigation.navigate('OrderSummary', {
      selectedCard: card,
      selectedSeats,
      totalAmount,
      ticketClass,
    });
  };

  const handleAddNewCard = () => {
    navigation.navigate('AddNewCard');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <UnifiedHeader
        title={t('payment.pay')}
        showBackButton={true}
        onBackPress={handleBackPress}
        backgroundColor={colors.bgCream}
        titleColor={colors.loginBackground}
      />

      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Saved Cards */}
        {cards.map(card => (
          <TouchableOpacity
            key={card.id}
            style={styles.cardInput}
            onPress={() => handleCardSelect(card)}
            activeOpacity={0.7}
          >
            {/* Card Icon */}
            <Card size={20} variant="Bold" color={colors.inputText} />

            {/* Card Number */}
            <Text style={styles.cardNumber}>
              •••• •••• •••• {card.lastFourDigits}
            </Text>

            {/* Card Type Logo Box */}
            <View style={styles.cardTypeBox}>
              <FastImage
                source={
                  card.cardType === 'visa'
                    ? require('../../../assets/visa.png')
                    : require('../../../assets/mastercard.png')
                }
                style={
                  card.cardType === 'visa'
                    ? styles.visaLogoSmall
                    : styles.mastercardLogoSmall
                }
                resizeMode={FastImage.resizeMode.contain}
              />
            </View>
          </TouchableOpacity>
        ))}

        {/* Add New Card Button */}
        <PrimaryButton
          title={t('payment.addNewCard')}
          onPress={handleAddNewCard}
          style={styles.addNewCardButton}
        />
      </AutoScrollView>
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
    paddingBottom: spacing(20),
  },
  // Card Input - Based on CSS "Dropdown Input" style
  cardInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: hp(49),
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    paddingHorizontal: spacing(12),
    marginBottom: spacing(8),
  },
  // Card Number Text
  cardNumber: {
    ...typography.label,
    color: colors.inputText,
    flex: 1,
    marginLeft: spacing(10),
  },
  // Card Type Box (white container for card logos)
  cardTypeBox: {
    width: wp(35),
    height: hp(21),
    backgroundColor: colors.white,
    borderRadius: borderRadius(4),
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Card Type Logos (small, for card input row)
  visaLogoSmall: {
    width: wp(32),
    height: hp(10),
  },
  mastercardLogoSmall: {
    width: wp(24),
    height: hp(14),
  },
  // Add New Card Button
  addNewCardButton: {
    width: '100%',
    height: hp(50),
    borderRadius: borderRadius(15),
  },
});

export default PaymentScreen;
