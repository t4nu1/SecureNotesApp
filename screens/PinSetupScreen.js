import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import { savePin } from '../storage/storage';

export default function PinSetupScreen({ navigation }) {
  const [pin, setPin] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleSetPin = async () => {
    if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
      Alert.alert('Invalid PIN', 'PIN must be exactly 4 digits.');
      return;
    }
    if (pin !== confirm) {
      Alert.alert('Mismatch', 'PINs do not match. Try again.');
      return;
    }
    await savePin(pin);
    navigation.replace('Notes');
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>🔐 Secure Notes</Text>
      <Text variant="bodyLarge" style={styles.subtitle}>Set a 4-digit PIN to protect your notes</Text>
      <TextInput
        label="Enter PIN"
        value={pin}
        onChangeText={setPin}
        keyboardType="numeric"
        secureTextEntry
        maxLength={4}
        style={styles.input}
        mode="outlined"
      />
      <TextInput
        label="Confirm PIN"
        value={confirm}
        onChangeText={setConfirm}
        keyboardType="numeric"
        secureTextEntry
        maxLength={4}
        style={styles.input}
        mode="outlined"
      />
      <Button mode="contained" onPress={handleSetPin} style={styles.button}>
        Set PIN
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f5f5f5' },
  title: { textAlign: 'center', marginBottom: 8, fontWeight: 'bold' },
  subtitle: { textAlign: 'center', marginBottom: 24, color: '#666' },
  input: { marginBottom: 16 },
  button: { marginTop: 8 },
});
