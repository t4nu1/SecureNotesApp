import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import { getPin } from '../storage/storage';

export default function PinLoginScreen({ navigation }) {
  const [pin, setPin] = useState('');

  const handleLogin = async () => {
    const stored = await getPin();
    if (pin === stored) {
      navigation.replace('Notes');
    } else {
      Alert.alert('Wrong PIN', 'Incorrect PIN. Please try again.');
      setPin('');
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>🔐 Secure Notes</Text>
      <Text variant="bodyLarge" style={styles.subtitle}>Enter your PIN to continue</Text>
      <TextInput
        label="PIN"
        value={pin}
        onChangeText={setPin}
        keyboardType="numeric"
        secureTextEntry
        maxLength={4}
        style={styles.input}
        mode="outlined"
      />
      <Button mode="contained" onPress={handleLogin} style={styles.button}>
        Unlock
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
