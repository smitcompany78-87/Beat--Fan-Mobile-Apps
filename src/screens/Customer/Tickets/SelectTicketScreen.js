import React, { useState } from 'react';
import { useTranslation } from '../../../hooks/useTranslation';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { useNavigation } from '@react-navigation/native';
import { colors, typography, spacing, hp, wp, fontSize, borderRadius } from '../../../theme';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import Button, { BUTTON_VARIANTS } from '../../../components/ui/Button';

// Seat status types
const SEAT_STATUS = {
  AVAILABLE: 'available',
  RESERVED: 'reserved',
  SELECTED: 'selected',
};

// Ticket types data
const ticketTypes = [
  {
    id: 'general',
    name: 'General',
    available: 5,
    price: 500,
    color: colors.secondary,
    icon: 'star',
  },
  {
    id: 'vip',
    name: 'VIP',
    available: 4,
    price: 700,
    color: colors.inputBackground,
    icon: 'heart',
  },
];

// Define seat layout with class assignment
// Each seat has: status ('a' = available, 'r' = reserved) and class ('general' or 'vip')
const getSeatLayout = () => {
  const layoutConfig = {
    A: [
      { status: 'r', class: 'general' },
      { status: 'a', class: 'general' },
      { status: 'a', class: 'vip' },
      { status: 'a', class: 'vip' },
      { status: 'a', class: 'vip' },
      { status: 'a', class: 'vip' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
    ],
    B: [
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'a', class: 'general' },
      { status: 'a', class: 'general' },
      { status: 'a', class: 'vip' },
      { status: 'a', class: 'vip' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
    ],
    C: [
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'a', class: 'general' },
      { status: 'a', class: 'general' },
      { status: 'a', class: 'vip' },
      { status: 'a', class: 'vip' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
    ],
    D: [
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
    ],
    E: [
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
    ],
    F: [
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
    ],
    G: [
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
    ],
    H: [
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'r', class: 'general' },
      { status: 'a', class: 'vip' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
      { status: 'r', class: 'vip' },
    ],
  };

  const seats = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

  rows.forEach((row, rowIndex) => {
    layoutConfig[row].forEach((seatData, colIndex) => {
      seats.push({
        id: `${row}${colIndex + 1}`,
        row,
        col: colIndex + 1,
        seatClass: seatData.class,
        status:
          seatData.status === 'a'
            ? SEAT_STATUS.AVAILABLE
            : SEAT_STATUS.RESERVED,
      });
    });
  });

  return seats;
};

const SelectTicketScreen = ({ route }) => {
  const navigation = useNavigation();
  const event = route.params?.event;

  const [seats, setSeats] = useState(getSeatLayout());
  const [selectedTicket, setSelectedTicket] = useState(null);

  const handleBackPress = () => {
    // If a class is selected, go back to class selection (deselect)
    if (selectedTicket) {
      // Reset selected seats
      setSeats(prevSeats =>
        prevSeats.map(s => {
          if (s.status === SEAT_STATUS.SELECTED) {
            return { ...s, status: SEAT_STATUS.AVAILABLE };
          }
          return s;
        }),
      );
      setSelectedTicket(null);
    } else {
      // No class selected, go back to previous screen
      navigation.goBack();
    }
  };

  // User must select a ticket class first
  const handleTicketTypePress = ticket => {
    // Reset any previously selected seats when changing class
    setSeats(prevSeats =>
      prevSeats.map(s => {
        if (s.status === SEAT_STATUS.SELECTED) {
          return { ...s, status: SEAT_STATUS.AVAILABLE };
        }
        return s;
      }),
    );
    setSelectedTicket(ticket.id);
  };

  // Handle seat press - only allowed if class matches
  const handleSeatPress = seat => {
    // No class selected yet - cannot select seats
    if (!selectedTicket) {
      return;
    }

    // Seat is reserved - cannot select
    if (seat.status === SEAT_STATUS.RESERVED) {
      return;
    }

    // Seat belongs to different class - cannot select
    if (seat.seatClass !== selectedTicket) {
      return;
    }

    // Toggle seat selection
    setSeats(prevSeats =>
      prevSeats.map(s => {
        if (s.id === seat.id) {
          return {
            ...s,
            status:
              s.status === SEAT_STATUS.AVAILABLE
                ? SEAT_STATUS.SELECTED
                : SEAT_STATUS.AVAILABLE,
          };
        }
        return s;
      }),
    );
  };

  // Get visual style for seat
  const getSeatStyle = (seat, selectedClass) => {
    // Reserved seats are always red
    if (seat.status === SEAT_STATUS.RESERVED) {
      return [styles.seat, styles.seatReserved];
    }

    // Selected seats are white
    if (seat.status === SEAT_STATUS.SELECTED) {
      return [styles.seat, styles.seatSelected];
    }

    // If no class selected, ALL non-reserved seats are unavailable (grey)
    if (!selectedClass) {
      return [styles.seat, styles.seatUnavailable];
    }

    // If seat belongs to selected class, show as available (beige)
    if (seat.seatClass === selectedClass) {
      return [styles.seat, styles.seatAvailable];
    }

    // Seat belongs to different class - stay unavailable (grey)
    return [styles.seat, styles.seatUnavailable];
  };

  // Get text color for seat
  const getSeatTextColor = (seat, selectedClass) => {
    if (seat.status === SEAT_STATUS.SELECTED) {
      return colors.bgDark;
    }
    return colors.white;
  };

  // Check if seat is pressable
  const isSeatPressable = seat => {
    if (!selectedTicket) return false;
    if (seat.status === SEAT_STATUS.RESERVED) return false;
    if (seat.seatClass !== selectedTicket) return false;
    return true;
  };

  // Group seats by row
  const seatsByRow = seats.reduce((acc, seat) => {
    if (!acc[seat.row]) acc[seat.row] = [];
    acc[seat.row].push(seat);
    return acc;
  }, {});

  const rowOrder = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

  // Get selected seats
  const selectedSeats = seats.filter(s => s.status === SEAT_STATUS.SELECTED);
  const selectedSeatsCount = selectedSeats.length;

  // Get selected ticket data
  const selectedTicketData = ticketTypes.find(t => t.id === selectedTicket);

  // Render a row with gap between columns 4 and 5
  const renderSeatRow = row => {
    const rowSeats = seatsByRow[row] || [];
    const leftSide = rowSeats.filter(s => s.col <= 4);
    const rightSide = rowSeats.filter(s => s.col > 4);

    return (
      <View key={row} style={styles.seatRow}>
        {/* Left side seats (1-4) */}
        <View style={styles.seatGroup}>
          {leftSide.map(seat => (
            <TouchableOpacity
              key={seat.id}
              style={getSeatStyle(seat, selectedTicket)}
              onPress={() => handleSeatPress(seat)}
              disabled={!isSeatPressable(seat)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.seatText,
                  { color: getSeatTextColor(seat, selectedTicket) },
                ]}
              >
                {seat.id}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Center gap/aisle */}
        <View style={styles.aisleGap} />

        {/* Right side seats (5-8) */}
        <View style={styles.seatGroup}>
          {rightSide.map(seat => (
            <TouchableOpacity
              key={seat.id}
              style={getSeatStyle(seat, selectedTicket)}
              onPress={() => handleSeatPress(seat)}
              disabled={!isSeatPressable(seat)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.seatText,
                  { color: getSeatTextColor(seat, selectedTicket) },
                ]}
              >
                {seat.id}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <UnifiedHeader
        title={t('tickets.selectTickets')}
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
        {/* Seat Grid */}
        <View style={styles.seatGridContainer}>
          {rowOrder.map(row => renderSeatRow(row))}
        </View>

        {/* Legend */}
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, styles.legendAvailable]} />
            <Text style={styles.legendText}>{t('tickets.available')}</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, styles.legendReserved]} />
            <Text style={styles.legendText}>{t('tickets.reserved')}</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, styles.legendSelected]} />
            <Text style={styles.legendText}>{t('tickets.selected')}</Text>
          </View>
        </View>
      </AutoScrollView>

      {/* Bottom Section - Ticket Types OR Summary */}
      {!selectedTicket ? (
        /* Ticket Types - Show when no class selected */
        <View style={styles.ticketTypesContainer}>
          {ticketTypes.map(ticket => (
            <TouchableOpacity
              key={ticket.id}
              style={[
                styles.ticketCard,
                { backgroundColor: ticket.color },
                selectedTicket === ticket.id && styles.ticketCardSelected,
              ]}
              onPress={() => handleTicketTypePress(ticket)}
              activeOpacity={0.8}
            >
              {/* Circle Icon */}
              <View style={styles.ticketIconCircle}>
                {ticket.icon === 'star' ? (
                  <Text style={styles.ticketIconText}>★</Text>
                ) : (
                  <FastImage
                    source={require('../../../assets/heart.png')}
                    style={{
                      width: 24,
                      height: 24,
                      tintColor: colors.secondary,
                    }}
                  />
                )}
              </View>

              {/* Ticket Info */}
              <View style={styles.ticketInfo}>
                <Text style={styles.ticketName}>
                  {ticket.name}{' '}
                  <Text style={styles.ticketAvailable}>
                    {ticket.available} {t('tickets.available').toUpperCase()}
                  </Text>
                </Text>
              </View>

              {/* Price */}
              <Text style={styles.ticketPrice}>${ticket.price}</Text>

              {/* Arrow */}
              <Text style={styles.ticketArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        /* Summary Section - Show when seats are selected */
        <View style={styles.summaryContainer}>
          {/* Selected Seat Label */}
          <Text style={styles.selectedSeatLabel}>{t('tickets.selectedSeat')}</Text>

          {/* Selected Seats Row */}
          <View style={styles.selectedSeatsRow}>
            {selectedSeats.map(seat => (
              <View key={seat.id} style={styles.selectedSeatBox}>
                <Text style={styles.selectedSeatText}>{seat.id}</Text>
              </View>
            ))}
          </View>

          {/* Price Row */}
          <View style={styles.priceRow}>
            <Text style={styles.totalPriceLabel}>{t('payment.total')}</Text>
            <Text style={styles.priceCalculation}>
              (${selectedTicketData?.price} x {selectedSeatsCount})
            </Text>
            <Text style={styles.totalPriceValue}>
              ${selectedTicketData?.price * selectedSeatsCount}
            </Text>
          </View>

          {/* Confirm Button */}
          <Button
            variant={BUTTON_VARIANTS.PRIMARY}
            title={t('tickets.makePayment')}
            onPress={() =>
              navigation.navigate('Payment', {
                selectedSeats: selectedSeats.map(s => s.id),
                totalAmount: selectedTicketData?.price * selectedSeatsCount,
                ticketClass: selectedTicket,
              })
            }
            style={styles.confirmButton}
          />
        </View>
      )}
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
  // Stage
  stageContainer: {
    alignItems: 'center',
    marginBottom: spacing(20),
  },
  stage: {
    width: '60%',
    height: hp(4),
    backgroundColor: colors.loginBackground,
    borderRadius: borderRadius(2),
    marginBottom: spacing(8),
  },
  stageText: {
    ...typography.medium,
    fontSize: fontSize(12),
    color: colors.loginBackground,
    letterSpacing: 2,
  },
  // Seat Grid
  seatGridContainer: {
    alignItems: 'center',
  },
  seatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing(8),
  },
  seatGroup: {
    flexDirection: 'row',
  },
  aisleGap: {
    width: wp(35),
  },
  seat: {
    width: wp(30),
    height: wp(30),
    borderRadius: borderRadius(5),
    marginHorizontal: spacing(2),
    justifyContent: 'center',
    alignItems: 'center',
  },
  seatReserved: {
    backgroundColor: colors.secondary,
  },
  seatAvailable: {
    backgroundColor: colors.inputBackground,
  },
  seatSelected: {
    backgroundColor: colors.white,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 5,
  },
  seatUnavailable: {
    backgroundColor: colors.gray,
    opacity: 0.4,
  },
  seatDisabled: {
    backgroundColor: colors.inputBackground,
    opacity: 0.5,
  },
  seatLocked: {
    backgroundColor: colors.gray,
    opacity: 0.4,
  },
  seatText: {
    ...typography.medium,
    fontSize: fontSize(12),
  },
  // Legend
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing(20),
    gap: spacing(20),
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(6),
  },
  legendDot: {
    width: 7,
    height: 7,
    borderRadius: borderRadius(2),
  },
  legendAvailable: {
    backgroundColor: colors.inputBackground,
  },
  legendReserved: {
    backgroundColor: colors.secondary,
  },
  legendSelected: {
    backgroundColor: colors.white,
    borderRadius: borderRadius(2),
  },
  legendText: {
    ...typography.medium,
    fontSize: fontSize(11),
    color: colors.loginBackground,
  },
  // Ticket Types - AT BOTTOM
  ticketTypesContainer: {
    paddingHorizontal: spacing(24),
    paddingVertical: spacing(16),
    paddingBottom: spacing(34),
    gap: spacing(12),
  },
  ticketCard: {
    flexDirection: 'row',
    alignItems: 'center',
    height: hp(71),
    borderRadius: borderRadius(12),
    paddingHorizontal: spacing(16),
  },
  ticketCardSelected: {
    borderWidth: 2,
    borderColor: colors.white,
  },
  ticketIconCircle: {
    width: wp(46),
    height: wp(46),
    borderRadius: wp(23),
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ticketIconText: {
    fontSize: fontSize(20),
    color: colors.secondary,
  },
  ticketInfo: {
    flex: 1,
    marginLeft: spacing(12),
  },
  ticketName: {
    ...typography.semibold,
    fontSize: fontSize(15.65),
    color: colors.white,
    textTransform: 'capitalize',
    letterSpacing: -0.005,
  },
  ticketAvailable: {
    fontSize: fontSize(15.65),
    ...typography.semibold,
  },
  ticketPrice: {
    ...typography.semibold,
    fontSize: fontSize(20.35),
    color: colors.white,
    textTransform: 'uppercase',
    letterSpacing: -0.005,
  },
  ticketArrow: {
    fontSize: fontSize(24),
    color: colors.white,
    marginLeft: spacing(8),
  },
  // Summary Section - When seats are selected
  summaryContainer: {
    backgroundColor: colors.inputBackground,
    paddingHorizontal: spacing(24),
    paddingVertical: spacing(16),
    paddingBottom: spacing(34),
    borderTopLeftRadius: borderRadius(27),
    borderTopRightRadius: borderRadius(27),
  },
  selectedSeatLabel: {
    ...typography.medium,
    fontSize: fontSize(16),
    color: colors.loginBackground,
    textAlign: 'center',
    marginBottom: spacing(8),
  },
  selectedSeatsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: spacing(12),
    marginBottom: spacing(12),
  },
  selectedSeatBox: {
    width: wp(28),
    height: wp(28),
    backgroundColor: colors.white,
    borderRadius: borderRadius(4),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  selectedSeatText: {
    ...typography.medium,
    fontSize: fontSize(14),
    color: colors.bgDark,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing(16),
  },
  totalPriceLabel: {
    ...typography.medium,
    fontSize: 16,
    color: colors.loginBackground,
  },
  priceCalculation: {
    ...typography.medium,
    fontSize: 16,
    color: colors.bgCream,
    flex: 1,
    marginLeft: spacing(8),
  },
  totalPriceValue: {
    ...typography.semibold,
    fontSize: fontSize(19),
    color: colors.secondary,
    textAlign: 'right',
    letterSpacing: 0.02,
  },
  confirmButton: {
    backgroundColor: colors.secondary,
    height: hp(50),
    borderRadius: borderRadius(15),
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmButtonText: {
    ...typography.semibold,
    fontSize: fontSize(18),
    color: colors.white,
  },
});

export default SelectTicketScreen;
