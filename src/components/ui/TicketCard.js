/**
 * TicketCard Component
 * Reusable card component for displaying tickets with image background,
 * gradient overlay, title, date, and action button
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, typography } from '../../theme';
import { spacing } from '../../utils/responsive';

const { width } = Dimensions.get('window');

const TicketCard = ({
  image,
  title,
  date,
  buttonText = 'View Ticket',
  onPress,
  onButtonPress,
  style,
  cardWidth = width - 48,
  cardHeight = 138,
  borderRadius = 12,
  showButton = true,
  showAccent = true,
  accentColor = colors.secondary,
  accentHeight = 126,
  accentOffset = 15,
  gradientColors = ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0)', colors.black],
  gradientLocations = [0, 0.686, 1],
}) => {
  const handlePress = () => {
    onPress?.();
  };

  const handleButtonPress = () => {
    onButtonPress?.();
  };

  const CardContent = () => (
    <View style={styles.wrapper}>
      {showAccent && (
        <View
          style={[
            styles.accentBar,
            {
              backgroundColor: accentColor,
              height: accentHeight,
              width: cardWidth - accentOffset * 2,
              left: accentOffset,
              borderRadius: borderRadius - 4,
            },
          ]}
        />
      )}
      <View
        style={[
          styles.card,
          { width: cardWidth, height: cardHeight, borderRadius },
          style,
        ]}
      >
        <ImageBackground
          source={image}
          style={styles.image}
          imageStyle={{ borderRadius }}
        >
          <View style={styles.overlay}>
            <LinearGradient
              colors={gradientColors}
              locations={gradientLocations}
              style={styles.gradient}
            />
            <View style={styles.content}>
              <View style={styles.textContainer}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.date}>{date}</Text>
              </View>
              {showButton && (
                <TouchableOpacity
                  onPress={handleButtonPress}
                  style={styles.button}
                  activeOpacity={0.8}
                >
                  <Text style={styles.buttonText}>{buttonText}</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </ImageBackground>
      </View>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={handlePress} activeOpacity={0.9}>
        <CardContent />
      </TouchableOpacity>
    );
  }

  return <CardContent />;
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    marginBottom: spacing(20),
  },
  accentBar: {
    position: 'absolute',
    top: 20,
    zIndex: 0,
  },
  card: {
    overflow: 'hidden',
    zIndex: 1,
  },
  image: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: spacing(18),
    paddingBottom: spacing(12),
  },
  textContainer: {
    flex: 1,
    marginRight: spacing(8),
  },
  title: {
    ...typography.cardTitle,
    color: colors.white,
    marginBottom: spacing(4),
  },
  date: {
    ...typography.caption,
    fontSize: 10,
    color: colors.bgCream,
  },
  button: {
    backgroundColor: colors.bgCream,
    width: 102.33,
    height: 23.91,
    borderRadius: 7.79,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    ...typography.medium,
    fontSize: 9,
    textAlign: 'center',
    color: colors.black,
  },
});

export default TicketCard;
