import React from 'react';
import { Alert } from 'react-native';
import { Card, IconButton, Text } from 'react-native-paper';

export default function NoteCard({ note, onDelete }) {
  const handleDelete = () => {
    Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => onDelete(note.id) },
    ]);
  };

  return (
    <Card style={{ marginBottom: 12, borderRadius: 10 }}>
      <Card.Content style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text variant="bodyMedium" style={{ flex: 1, marginRight: 8 }}>
          {note.text}
        </Text>
        <IconButton icon="delete" size={20} onPress={handleDelete} />
      </Card.Content>
    </Card>
  );
}
