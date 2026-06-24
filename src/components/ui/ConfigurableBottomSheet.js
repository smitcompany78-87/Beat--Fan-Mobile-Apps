/**
 * Configurable Bottom Sheet Component
 * Unified bottom sheet with configuration-driven content
 */

import React, {
  forwardRef,
  useCallback,
  useMemo,
  useRef,
  useImperativeHandle,
} from 'react';
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
} from '@gorhom/bottom-sheet';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CloseCircle } from '../../theme';

import FilterContent from './bottomSheet/FilterContent';
import SearchContent from './bottomSheet/SearchContent';
import LanguageContent from './bottomSheet/LanguageContent';
import ContactContent from './bottomSheet/ContactContent';
import SocialMediaContent from './bottomSheet/SocialMediaContent';
import {
  BOTTOM_SHEET_TYPES,
  BOTTOM_SHEET_CONFIGS,
  FILTER_SCENARIOS,
} from './bottomSheet/bottomSheetConfig';
import {
  colors,
  typography,
  spacing,
  wp,
  hp,
  fontSize,
  borderRadius,
} from '../../theme';
import Button, { BUTTON_VARIANTS } from './Button';
import { useTranslation } from '../../hooks/useTranslation';

// --- Consolidated Content Components ---

const SelectDayContent = ({
  eventDays = [],
  selectedDay,
  onSelect,
  onAction,
}) => {
  const { t } = useTranslation();
  return (
    <View style={styles.content}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {eventDays.map((day, index) => (
          <TouchableOpacity
            key={day.id || index}
            style={[
              styles.card,
              selectedDay?.id === day.id && styles.cardSelected,
            ]}
            onPress={() => onSelect(day)}
          >
            <Text style={styles.cardText}>{day.date}</Text>
            <Text style={styles.cardSubtext}>{day.dayName}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Button
        variant={BUTTON_VARIANTS.PRIMARY}
        title={t('common.next')}
        onPress={() => onAction('next')}
        disabled={!selectedDay}
        style={styles.actionButton}
      />
    </View>
  );
};

const SelectTicketContent = ({
  ticketTypes = [],
  selectedTickets = {},
  onAction,
}) => {
  const { t } = useTranslation();
  return (
    <View style={styles.content}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {ticketTypes.map(ticketType => {
          const count = selectedTickets[ticketType.id] || 0;
          return (
            <View key={ticketType.id} style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardText}>{ticketType.name}</Text>
                <Text style={styles.cardSubtext}>${ticketType.price}</Text>
              </View>
              <View style={styles.qtyContainer}>
                <TouchableOpacity
                  onPress={() => onAction('decrement', ticketType)}
                  style={styles.qtyBtn}
                >
                  <Text style={styles.qtyBtnText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.qtyText}>{count}</Text>
                <TouchableOpacity
                  onPress={() => onAction('increment', ticketType)}
                  style={styles.qtyBtn}
                >
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>
      <Button
        variant={BUTTON_VARIANTS.PRIMARY}
        title={t('common.continue')}
        onPress={() => onAction('continue')}
        disabled={!Object.values(selectedTickets).some(c => c > 0)}
        style={styles.actionButton}
      />
    </View>
  );
};

const WriteReviewContent = ({ artistName, onAction, isSaving = false }) => {
  const { t } = useTranslation();
  const [rating, setRating] = React.useState(4);
  const [text, setText] = React.useState('');
  const [error, setError] = React.useState('');
  const activeStarColor = colors.starRating;

  return (
    <View style={styles.content}>
      <View style={styles.starContainer}>
        {[0, 1, 2, 3, 4].map(idx => (
          <TouchableOpacity key={idx} onPress={() => setRating(idx + 1)}>
            <Text
              style={[
                styles.starGlyph,
                { color: idx < rating ? activeStarColor : colors.lightGray },
              ]}
            >
              ★
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {!!error && <Text style={styles.errorText}>{error}</Text>}
      <TextInput
        style={styles.textInput}
        placeholder={t('placeholders.writeHere')}
        placeholderTextColor={colors.bgCream}
        multiline
        value={text}
        onChangeText={value => {
          setText(value);
          if (error) setError('');
        }}
      />
      <Button
        variant={BUTTON_VARIANTS.PRIMARY}
        title={t('common.save')}
        loading={isSaving}
        onPress={() => {
          if (!rating || rating < 1) {
            setError('Please select a rating.');
            return;
          }
          if (!text.trim()) {
            setError('Please write a review.');
            return;
          }
          setError('');
          onAction('save', { rating, reviewText: text.trim() });
        }}
        style={styles.actionButton}
      />
    </View>
  );
};

// --- Shared Header Component (defined outside to avoid re-creating on every render) ---
const BottomSheetHeader = ({
  title,
  showCloseButton,
  onClosePress,
  topInset,
}) => (
  <View style={[styles.headerContainer, { paddingTop: topInset }]}>
    {showCloseButton && (
      <TouchableOpacity onPress={onClosePress} style={styles.closeButton}>
        <CloseCircle size={24} color={colors.white} />
      </TouchableOpacity>
    )}
    <Text style={styles.headerTitle}>{title}</Text>
  </View>
);

// --- Main Component ---

const ConfigurableBottomSheetComponent = forwardRef(
  ({ type, onClose, config = {}, ...props }, ref) => {
    const insets = useSafeAreaInsets();
    const sheetRef = useRef(null);

    // Get sheet configuration based on type
    const sheetConfig = BOTTOM_SHEET_CONFIGS[type] || {};

    // Called by BottomSheetModal when it has fully dismissed
    const handleModalDismiss = useCallback(() => {
      if (onClose) {
        onClose();
      }
    }, [onClose]);

    // Called by content components that want to close the sheet
    const handleContentClose = useCallback(() => {
      sheetRef.current?.dismiss();
    }, []);

    // Expose present/dismiss to parent via ref — sheetRef is stable so deps are []
    useImperativeHandle(
      ref,
      () => ({
        present: () => sheetRef.current?.present(),
        dismiss: () => sheetRef.current?.dismiss(),
      }),
      [],
    );

    const renderBackdrop = useCallback(
      backdropProps => (
        <BottomSheetBackdrop
          {...backdropProps}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          pressBehavior="close"
        />
      ),
      [],
    );

    const renderContent = () => {
      switch (type) {
        case BOTTOM_SHEET_TYPES.FILTER:
          return (
            <FilterContent
              scenario={config.scenario || FILTER_SCENARIOS.LOCATION}
              onApply={config.onApply}
              onClose={handleContentClose}
              initialFilters={config.initialFilters}
              categories={config.categories}
              statuses={config.statuses}
            />
          );

        case BOTTOM_SHEET_TYPES.SEARCH:
          return (
            <SearchContent
              onSelectItem={config.onSelectItem}
              onClose={handleContentClose}
              favorites={config.favorites}
            />
          );

        case BOTTOM_SHEET_TYPES.LANGUAGE:
          return <LanguageContent onClose={handleContentClose} />;

        case BOTTOM_SHEET_TYPES.CONTACT:
          return <ContactContent onClose={handleContentClose} />;

        case BOTTOM_SHEET_TYPES.SOCIAL_MEDIA:
          return <SocialMediaContent onClose={handleContentClose} />;

        case BOTTOM_SHEET_TYPES.SELECT_DAY:
          return (
            <SelectDayContent
              eventDays={config.eventDays}
              selectedDay={config.selectedDay}
              onSelect={day => config.onSelectDay?.(day)}
              onAction={action => config.onAction?.(action)}
            />
          );

        case BOTTOM_SHEET_TYPES.SELECT_TICKET:
          return (
            <SelectTicketContent
              ticketTypes={config.ticketTypes}
              selectedTickets={config.selectedTickets}
              onAction={action => config.onAction?.(action)}
            />
          );

        case BOTTOM_SHEET_TYPES.WRITE_REVIEW:
          return (
            <WriteReviewContent
              artistName={config.artistName}
              isSaving={config.isSaving}
              onAction={data => config.onAction?.(data)}
            />
          );

        default:
          return null;
      }
    };

    return (
      <BottomSheetModal
        ref={sheetRef}
        backdropComponent={renderBackdrop}
        onDismiss={handleModalDismiss}
        enablePanDownToClose={false}
        enableDynamicSizing={sheetConfig.enableDynamicSizing ?? false}
        enableHandlePanningGesture={false}
        enableContentPanningGesture={false}
        backgroundStyle={styles.backgroundStyle}
        handleIndicatorStyle={styles.handleIndicator}
        keyboardBehavior="extend"
        android_keyboardInputMode="adjustResize"
        style={styles.modalStyle}
      >
        {sheetConfig.showHeader && (
          <BottomSheetHeader
            title={sheetConfig.headerTitle || config.headerTitle || ''}
            showCloseButton={sheetConfig.showCloseButton}
            onClosePress={handleContentClose}
            topInset={insets.top}
          />
        )}
        <BottomSheetView style={styles.contentContainer}>
          {renderContent()}
        </BottomSheetView>
      </BottomSheetModal>
    );
  },
);

const ConfigurableBottomSheet = React.memo(ConfigurableBottomSheetComponent);

// --- Styles ---
const styles = StyleSheet.create({
  backgroundStyle: {
    backgroundColor: colors.bgCream, // #EFE4CC
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  handleIndicator: {
    backgroundColor: colors.loginBackground, // #2E2E2E
    width: 134,
    height: 5,
    borderRadius: 100,
    marginTop: 8,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing(16),
    backgroundColor: colors.background,
    minHeight: hp(56),
    borderWidth: 0,
    borderColor: 'transparent',
    borderBottomWidth: 0,
  },
  closeButton: {
    position: 'absolute',
    left: spacing(16),
    zIndex: 1,
    padding: spacing(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    ...typography.subHeader,
    color: colors.white,
    textAlign: 'center',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: colors.background,
    borderWidth: 0,
    borderColor: 'transparent',
  },
  modalStyle: {
    borderWidth: 0,
    borderColor: 'transparent',
  },
  // Existing styles for content, card, etc.
  content: {
    flex: 1,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(20),
    padding: spacing(16),
    marginBottom: spacing(12),
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: colors.secondary,
  },
  cardText: {
    ...typography.label,
    color: colors.white,
  },
  cardSubtext: {
    ...typography.label,
    color: colors.secondary,
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(10),
  },
  qtyBtn: {
    width: wp(28),
    height: wp(28),
    borderRadius: wp(14),
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyBtnText: {
    color: colors.white,
    fontSize: fontSize(18),
    fontWeight: 'bold',
  },
  qtyText: {
    ...typography.label,
    color: colors.white,
  },
  actionButton: {
    marginTop: spacing(16),
    marginBottom: spacing(10),
  },
  starContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing(8),
    marginVertical: spacing(20),
  },
  star: {
    width: wp(40),
    height: wp(40),
    resizeMode: 'contain',
  },
  starGlyph: {
    width: wp(40),
    height: wp(40),
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: fontSize(28),
    lineHeight: hp(40),
  },
  textInput: {
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(12),
    padding: spacing(12),
    height: hp(120),
    ...typography.body,
    color: colors.black,
    textAlignVertical: 'top',
  },
  errorText: {
    ...typography.caption,
    color: colors.error,
    marginBottom: spacing(8),
    textAlign: 'center',
  },
});

export default ConfigurableBottomSheet;
export { BOTTOM_SHEET_TYPES, BOTTOM_SHEET_CONFIGS, FILTER_SCENARIOS };
