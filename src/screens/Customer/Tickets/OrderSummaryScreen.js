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
import { colors, typography, Calendar, Clock, Card, spacing, hp, fontSize, borderRadius, wp } from '../../../theme';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { PrimaryButton } from '../../../components/ui/Buttons';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import Button, { BUTTON_VARIANTS } from '../../../components/ui/Button';
import { useTranslation } from '../../../hooks/useTranslation';

const OrderSummaryScreen = ({ route }) => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const { selectedCard, selectedSeats, totalAmount, ticketClass } =
    route.params || {};

  const [promoCode, setPromoCode] = useState('');

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handlePayNow = () => {
    // Navigate to success screen with payment success text
    navigation.navigate('Success', {
      successText:
        'Payment Successful!\nYour ticket has been booked\nsuccessfully.',
      buttonText: 'View Ticket',
      nextScreen: 'TicketDetail',
      ticketData: {
        id: '022897',
        type: 'VIP',
        seatNo: selectedSeats.join(', '),
        row: '5',
        category: 'Gold',
        price: `$${totalAmount}`,
        eventName: 'Above & Beyond #ABGT500',
        date: '21 September, 2026',
        time: '03:45 PM',
      },
    });
  };

  // Mock data
  const orderNumber = 'ID321536123124';
  const orderDate = '21 September, 2026';
  const orderTime = '03:45 PM';
  const subtotal = 2500;
  const vat = 7.5;
  const total = 2505;
  const seats = ['B6', 'C3', 'C4', 'C5', 'C6'];
  const pricePerSeat = 500;

  return (
    <View style={styles.container}>
      {/* Header */}
      <UnifiedHeader
        title={t('tickets.orderSummary')}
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
        {/* Order Number */}
        <Text style={styles.orderNumber}>
          {t('tickets.orderNumber')}{' '}
          <Text style={styles.orderNumberValue}>{orderNumber}</Text>
        </Text>

        {/* Date and Time Row */}
        <View style={styles.dateTimeRow}>
          <View style={styles.dateTimeItem}>
            <Calendar size={22} variant="Linear" color={colors.secondary} />
            <Text style={styles.dateTimeText}>{orderDate}</Text>
          </View>
          <View style={styles.dateTimeItem}>
            <Clock size={22} variant="Linear" color={colors.secondary} />
            <Text style={styles.dateTimeText}>{orderTime}</Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Transaction Section */}
        <Text style={styles.sectionTitle}>{t('tickets.transaction')}</Text>

        {/* VIP Seats */}
        <View style={styles.transactionRow}>
          <Text style={styles.transactionLabel}>{t('tickets.vipSeats')}</Text>
          <Text style={styles.transactionValue}>
            ({seats.join(', ')}) ${pricePerSeat}{' '}
            <Text style={styles.redText}>X {seats.length}</Text>
          </Text>
        </View>

        {/* Promo Code Input */}
        <View style={styles.promoContainer}>
          <View style={styles.promoInputRow}>
            <Card size={20} variant="Bold" color={colors.inputText} />
            <TextInput
              style={styles.promoInput}
              value={promoCode}
              onChangeText={setPromoCode}
              placeholder={t('tickets.enterPromoCode')}
              placeholderTextColor={colors.inputText}
            />
          </View>
          <Button
            variant={BUTTON_VARIANTS.TERTIARY}
            title={t('common.apply')}
            size="small"
            style={styles.applyBox}
          />
        </View>

        {/* Subtotal */}
        <View style={styles.transactionRow}>
          <Text style={styles.transactionLabel}>{t('payment.subtotal')}</Text>
          <Text style={styles.transactionValueRight}>${subtotal}</Text>
        </View>

        {/* VAT */}
        <View style={styles.transactionRow}>
          <Text style={styles.transactionLabel}>
            {t('tickets.vat')} <Text style={styles.redText}>15%</Text>
          </Text>
          <Text style={styles.transactionValueRight}>
            ${vat} <Text style={styles.redText}>X {seats.length}</Text>
          </Text>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Total */}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>{t('payment.total')}</Text>
          <Text style={styles.totalValue}>${total}</Text>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Payment Method */}
        <Text style={styles.sectionTitle}>{t('tickets.paymentMethod')}</Text>

        {/* Payment Card Display */}
        <View style={styles.paymentMethodContainer}>
          <Card size={20} variant="Bold" color={colors.inputText} />
          <Text style={styles.cardNumber}>
            •••• •••• •••• {selectedCard?.lastFourDigits || '1234'}
          </Text>
          <View style={styles.cardTypeBox}>
            <FastImage
              source={
                selectedCard?.cardType === 'mastercard'
                  ? require('../../../assets/mastercard.png')
                  : require('../../../assets/visa.png')
              }
              style={
                selectedCard?.cardType === 'mastercard'
                  ? styles.mastercardLogoSmall
                  : styles.visaLogoSmall
              }
              resizeMode={FastImage.resizeMode.contain}
            />
          </View>
        </View>
      </AutoScrollView>

      {/* Pay Now Button */}
      <View style={styles.bottomContainer}>
        <PrimaryButton
          title={t('tickets.payNow')}
          onPress={handlePayNow}
          style={styles.payNowButton}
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
    paddingBottom: spacing(20),
  },
  orderNumber: {
    ...typography.semibold,
    fontSize: 15,
    color: colors.loginBackground,
    marginBottom: spacing(12),
  },
  orderNumberValue: {
    color: colors.secondary,
  },
  redText: {
    color: colors.secondary,
  },
  dateTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(20),
    marginBottom: spacing(12),
  },
  dateTimeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(8),
  },
  dateTimeText: {
    ...typography.regular,
    fontSize: fontSize(14),
    color: colors.loginBackground,
  },
  divider: {
    height: 1,
    backgroundColor: colors.loginBackground,
    marginVertical: spacing(12),
  },
  sectionTitle: {
    ...typography.semibold,
    fontSize: 15,
    color: colors.loginBackground,
    marginBottom: spacing(12),
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing(8),
  },
  transactionLabel: {
    ...typography.medium,
    fontSize: fontSize(16),
    color: colors.loginBackground,
  },
  transactionValue: {
    ...typography.medium,
    fontSize: fontSize(12),
    color: colors.loginBackground,
    textAlign: 'right',
  },
  transactionValueRight: {
    ...typography.medium,
    fontSize: fontSize(16),
    color: colors.loginBackground,
    textAlign: 'right',
  },
  promoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: hp(49),
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    paddingHorizontal: spacing(12),
    marginBottom: spacing(12),
  },
  promoInputRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  promoInput: {
    flex: 1,
    ...typography.medium,
    fontSize: fontSize(14),
    color: colors.inputText,
    marginLeft: spacing(10),
  },
  applyBox: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing(8),
    paddingVertical: spacing(4),
    borderRadius: borderRadius(5),
    shadowColor: colors.shadowColor,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.11,
    shadowRadius: 8,
    elevation: 2,
  },
  applyText: {
    ...typography.medium,
    fontSize: fontSize(12),
    color: colors.loginBackground,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    ...typography.semibold,
    fontSize: fontSize(20),
    color: colors.loginBackground,
  },
  totalValue: {
    ...typography.semibold,
    fontSize: fontSize(20),
    color: colors.loginBackground,
  },
  paymentMethodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: hp(49),
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    paddingHorizontal: spacing(12),
    marginBottom: spacing(8),
  },
  cardNumber: {
    ...typography.medium,
    fontSize: fontSize(14),
    color: colors.inputText,
    flex: 1,
    marginLeft: spacing(10),
  },
  cardTypeBox: {
    width: wp(42),
    height: hp(25),
    backgroundColor: colors.white,
    borderRadius: borderRadius(5),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.11,
    shadowRadius: 8,
    elevation: 2,
  },
  visaLogoSmall: {
    width: wp(38),
    height: hp(11),
  },
  mastercardLogoSmall: {
    width: wp(24),
    height: hp(14),
  },
  bottomContainer: {
    paddingHorizontal: spacing(24),
    paddingVertical: spacing(16),
    paddingBottom: spacing(34),
  },
  payNowButton: {
    width: '100%',
    height: hp(50),
    borderRadius: borderRadius(15),
  },
});

export default OrderSummaryScreen;
