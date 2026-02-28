import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  FlatList,
} from 'react-native';
import * as Speech from 'expo-speech';
import { getNotes, saveNote, deleteNote } from '../utils/storage';

export default function DiscussionScreen() {
  const [noteContent, setNoteContent] = useState('');
  const [notes, setNotes] = useState([]);
  const [instructions, setInstructions] = useState('Add a note or use text-to-speech to listen.');

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    const allNotes = await getNotes();
    setNotes(allNotes);
  };

  const handleSave = async () => {
    if (!noteContent.trim()) {
      setInstructions('Could not save empty note. Please add a message to your note.');
      return;
    }
    try {
      await saveNote(noteContent.trim());
      setNoteContent('');
      await loadNotes();
      setInstructions('Note saved successfully.');
    } catch (err) {
      Alert.alert('Error', 'Failed to save note');
    }
  };

  const handleDelete = async (noteId) => {
    Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteNote(noteId);
          await loadNotes();
          setInstructions('Note deleted.');
        },
      },
    ]);
  };

  const handleListen = (content) => {
    Speech.speak(content, {
      language: 'en',
      rate: 1.0,
      pitch: 1.0,
    });
    setInstructions('Reading note aloud...');
  };

  const handleStopSpeech = () => {
    Speech.stop();
    setInstructions('Speech stopped.');
  };

  const renderNote = ({ item }) => (
    <View style={styles.noteCard}>
      <View style={styles.noteHeader}>
        <Text style={styles.noteDate}>{item.date}</Text>
        <View style={styles.noteActions}>
          <TouchableOpacity onPress={() => handleListen(item.content)}>
            <Text style={styles.listenButton}>Listen</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDelete(item.id)}>
            <Text style={styles.deleteButton}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.noteContent}>{item.content}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>Discussion</Text>
        <Text style={styles.headerSubtitle}>Voice Notes & Discussion Board</Text>
      </View>

      <View style={styles.inputSection}>
        <Text style={styles.instructionsText}>{instructions}</Text>

        <TextInput
          style={styles.textarea}
          placeholder="Type your note here..."
          placeholderTextColor="#999"
          value={noteContent}
          onChangeText={setNoteContent}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Note</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.listenAllButton} onPress={handleStopSpeech}>
            <Text style={styles.listenAllButtonText}>Stop Speech</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.notesSection}>
        <Text style={styles.notesTitle}>
          Your Notes ({notes.length})
        </Text>
        {notes.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.emptyText}>You don't have any notes yet.</Text>
          </View>
        ) : (
          <FlatList
            data={notes}
            keyExtractor={(item) => item.id}
            renderItem={renderNote}
            contentContainerStyle={styles.notesList}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  headerBar: {
    backgroundColor: '#1C5E55',
    padding: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#cde8e4',
    marginTop: 4,
  },
  inputSection: {
    backgroundColor: '#fff',
    margin: 12,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  instructionsText: {
    fontSize: 13,
    color: '#1C5E55',
    marginBottom: 12,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  textarea: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    minHeight: 100,
    color: '#333',
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#1C5E55',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  listenAllButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  listenAllButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  notesSection: {
    flex: 1,
    paddingHorizontal: 12,
  },
  notesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  notesList: {
    paddingBottom: 20,
  },
  noteCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  noteDate: {
    fontSize: 12,
    color: '#888',
  },
  noteActions: {
    flexDirection: 'row',
    gap: 12,
  },
  listenButton: {
    fontSize: 13,
    color: '#1C5E55',
    fontWeight: '600',
  },
  deleteButton: {
    fontSize: 13,
    color: '#d32f2f',
    fontWeight: '600',
  },
  noteContent: {
    fontSize: 14,
    color: '#444',
    lineHeight: 20,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 14,
    color: '#888',
  },
});
