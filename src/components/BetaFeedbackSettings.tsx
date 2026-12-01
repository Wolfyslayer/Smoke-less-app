import React, { useState } from 'react';
import { Linking, Platform, Text } from 'react-native';
import * as Application from 'expo-application';
import { useThemeColors } from '../theme';
import { AppButton } from './ui';

export function BetaFeedbackSettings() {
  const colors = useThemeColors();
  const [failed, setFailed] = useState(false);
  const android = Platform.OS === 'android' ? Platform.constants : null;
  const device = android ? [android.Manufacturer, android.Model].filter(Boolean).join(' ') : '';
  const system = android ? `Android ${android.Release} (API ${Platform.Version})` : Platform.OS;
  const app = [Application.nativeApplicationVersion, Application.nativeBuildVersion]
    .filter(Boolean).join(' / ');
  const info = [device, system, app && `Smoke Less ${app}`].filter(Boolean).join(' · ').slice(0, 240);

  async function openReport() {
    setFailed(false);
    try {
      await Linking.openURL('https://wolfyslayer.online/smoke-less/beta/#app-feedback=' + encodeURIComponent(info));
    } catch {
      setFailed(true);
    }
  }

  return <>
    <Text style={{ color: colors.muted }}>
      Formuläret öppnas i betaportalen. Där väljer du om enhetsmodell, Android-version och appens versions- och byggnummer ska följa med rapporten.
    </Text>
    <AppButton title="Öppna rapportformuläret" onPress={() => void openReport()} />
    {failed && <Text accessibilityLiveRegion="polite" style={{ color: colors.muted }}>
      Betaportalen kunde inte öppnas. Försök igen.
    </Text>}
  </>;
}
