import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = '@secure_notes';
const PIN_KEY = '@secure_pin';

export const getNotes = async () => {
  const data = await AsyncStorage.getItem(NOTES_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveNotes = async (notes) => {
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
};

export const getPin = async () => {
  return await AsyncStorage.getItem(PIN_KEY);
};

export const savePin = async (pin) => {
  await AsyncStorage.setItem(PIN_KEY, pin);
};
