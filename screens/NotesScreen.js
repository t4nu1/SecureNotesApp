import React, { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Text, TextInput, Button, Divider } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import NoteCard from '../components/NoteCard';
import { getNotes, saveNotes } from '../storage/storage';

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');

  useFocusEffect(
    useCallback(() => {
      getNotes().then(setNotes);
    }, [])
  );

  const addNote = async () => {
    if (!text.trim()) return;
    const newNote = { id: Date.now().toString(), text: text.trim() };
    const updated = [newNote, ...notes];
    setNotes(updated);
    await saveNotes(updated);
    setText('');
  };

  const deleteNote = async (id) => {
    const updated = notes.filter((n) => n.id !== id);
    setNotes(updated);
    await saveNotes(updated);
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={styles.header}>🔐 Secure Notes</Text>
      <TextInput
        label="Write a note..."
        value={text}
        onChangeText={setText}
        mode="outlined"
        multiline
        style={styles.input}
      />
      <Button mode="contained" onPress={addNote} style={styles.button}>
        Save Note
      </Button>
      <Divider style={styles.divider} />
      {notes.length === 0 ? (
        <Text style={styles.empty}>No notes yet. Add one above!</Text>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <NoteCard note={item} onDelete={deleteNote} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  header: { textAlign: 'center', marginBottom: 16, fontWeight: 'bold' },
  input: { marginBottom: 12 },
  button: { marginBottom: 8 },
  divider: { marginVertical: 12 },
  empty: { textAlign: 'center', color: '#999', marginTop: 32 },
});
