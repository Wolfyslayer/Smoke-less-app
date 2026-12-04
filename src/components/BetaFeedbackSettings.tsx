import {BetaCodeRequest} from './BetaCodeRequest';
import React, { useRef, useState } from 'react';
import { Platform, Text, TextInput, View } from 'react-native';
import * as Application from 'expo-application';
import { useThemeColors } from '../theme';
import {Bug,MessageSquare} from 'lucide-react-native';
import {SettingsChoiceRow,SettingsGroup} from './SettingsRows';
import { AppButton,AppCard } from './ui';
import { SettingsSwitch } from './SettingsSwitch';
import { submitBetaReport, type ReportKind } from '../feedback/submitBetaReport';

export function BetaFeedbackSettings() {
  const colors = useThemeColors();
  const submitting = useRef(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [kind, setKind] = useState<ReportKind>('bug');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [includeDevice, setIncludeDevice] = useState(false);

  const android = Platform.OS === 'android' ? Platform.constants : null;
  const device = android ? [android.Manufacturer, android.Model].filter(Boolean).join(' ') : '';
  const system = android ? `Android ${android.Release} (API ${Platform.Version})` : Platform.OS;
  const app = [Application.nativeApplicationVersion, Application.nativeBuildVersion]
    .filter(Boolean).join(' / ');
  const info = [device, system, app && `Smoke Less ${app}`].filter(Boolean).join(' · ').slice(0, 240);
  const suffix = includeDevice && info ? '\n\nEnhetsuppgifter: ' + info : '';
  const limit = 5000 - suffix.length;
  const inputStyle = {
    color: colors.text, borderColor: colors.border, borderWidth: 1, borderRadius: 12,
    padding: 12, fontSize: 16, minHeight: 48,
  };

  async function sendReport() {
    if (submitting.current || !title.trim() || !description.trim() ||
        description.length > limit || !email.trim() || !code) return;
    submitting.current = true;
    setBusy(true);
    setMessage('');
    setCode('');
    try {
      const result = await submitBetaReport(email.trim(), code, {
        kind, title: title.trim(), description: description.trim() + suffix,
      });
      if (result === 'sent') {
        setTitle('');
        setDescription('');
        setIncludeDevice(false);
        setMessage('Rapporten har skickats.');
      } else {
        setMessage(result === 'signIn'
          ? 'Kunde inte logga in. Kontrollera e-post och koden från ditt mejl.'
          : 'Kontot behöver godkänd betaåtkomst för att skicka rapporter.');
      }
    } catch {
      setMessage('Kunde inte bekräfta att rapporten skickades. Kontrollera dina rapporter innan du försöker igen.');
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return <View style={{gap:16}}>
    <View accessibilityRole="radiogroup" accessibilityLabel="Rapporttyp">
      <SettingsGroup title="RAPPORTTYP">
        <SettingsChoiceRow title="Felrapport" description="Något i appen fungerar inte" icon={Bug}
          checked={kind==='bug'} disabled={busy} onPress={()=>setKind('bug')}/>
        <SettingsChoiceRow title="Feedback" description="Dela ett förslag eller en synpunkt" icon={MessageSquare}
          checked={kind==='feedback'} disabled={busy} onPress={()=>setKind('feedback')} last/>
      </SettingsGroup>
    </View>
    <AppCard>
      <Text style={{ color: colors.text }}>Rubrik</Text>
      <TextInput accessibilityLabel="Rubrik" style={inputStyle} value={title} onChangeText={setTitle} maxLength={120} editable={!busy} />
      <Text style={{ color: colors.text }}>Beskrivning</Text>
      <TextInput accessibilityLabel="Beskrivning" style={[inputStyle, { minHeight: 108, textAlignVertical: 'top' }]}
        value={description} onChangeText={setDescription} multiline maxLength={limit} editable={!busy} />
      <SettingsSwitch label="Bifoga enhetsuppgifter" value={includeDevice} disabled={busy} onValueChange={setIncludeDevice} />
      {includeDevice && info ? <Text style={{ color: colors.muted }}>{info}</Text> : null}
      {description.length > limit && <Text style={{ color: colors.muted }}>Korta beskrivningen eller avmarkera enhetsuppgifterna.</Text>}
    </AppCard>
    <AppCard>
      <Text accessibilityRole="header" style={{color:colors.text,fontWeight:'700'}}>Betakonto</Text>
      <Text style={{color:colors.muted}}>Ett godkänt betakonto krävs för att skicka rapporten.</Text>
      <Text style={{ color: colors.text }}>Betakontots e-postadress</Text>
      <TextInput accessibilityLabel="Betakontots e-postadress" style={inputStyle} value={email} onChangeText={setEmail}
        keyboardType="email-address" autoCapitalize="none" autoCorrect={false} autoComplete="email" editable={!busy} />
      <BetaCodeRequest email={email} disabled={busy}/>
      <Text style={{ color: colors.text }}>Engångskod från mejlet</Text>
      <TextInput accessibilityLabel="Engångskod från mejlet" style={inputStyle} value={code} onChangeText={setCode}
        keyboardType="number-pad" autoComplete="one-time-code" maxLength={10} editable={!busy} />
      <AppButton title={busy ? 'Skickar…' : 'Skicka rapport'} onPress={() => void sendReport()}
        disabled={busy || !title.trim() || !description.trim() || description.length > limit || !email.trim() || !code} />
      {message && <Text accessibilityLiveRegion="polite" style={{ color: colors.text }}>{message}</Text>}
    </AppCard>
  </View>;
}
