/**
 * AboutScreen — displays app branding (logo, name, version) and the project team.
 */
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconButton } from '../components/IconButton';
import { colors, fontSize, spacing } from '../theme';
import type { RootStackParamList } from '../types';
import { selectionFeedback } from '../utils/haptics';

type Props = NativeStackScreenProps<RootStackParamList, 'About'>;

export function AboutScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();

  const handleBack = () => {
    selectionFeedback();
    navigation.goBack();
  };

  return (
    <View style={styles.screen}>
      {/* ---- App bar -------------------------------------------------- */}
      <View style={[styles.appBar, { paddingTop: insets.top + spacing.sm }]}>
        <View style={styles.appBarSide}>
          <IconButton
            name="arrow-left"
            onPress={handleBack}
            accessibilityLabel="Back to My Drawings"
          />
        </View>
        <Text style={styles.title} numberOfLines={1}>
          About
        </Text>
        <View style={styles.appBarSide} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* App brand card and team list will be added in the next steps. */}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  appBarSide: {
    width: 48,
    alignItems: 'flex-start',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    gap: spacing.lg,
  },
});
