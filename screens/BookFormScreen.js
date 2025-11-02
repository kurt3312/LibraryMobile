import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, StyleSheet, Alert } from 'react-native';

export default function BookFormScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publishedDate, setPublishedDate] = useState(''); // format YYYY-MM-DD
  const [genre, setGenre] = useState('');

  const onSubmit = () => {
    // Basic client-side validation (optional)
    if (!title || !author || !isbn || !publishedDate || !genre) {
      Alert.alert('Validation', 'Please fill all fields.');
      return;
    }

    // Instead of sending to Django back-end (lab requirement says don't send),
    // just navigate to Confirmation screen and pass values as params.
    navigation.navigate('Confirmation', {
      title, author, isbn, publishedDate, genre
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Book title" />

      <Text style={styles.label}>Author</Text>
      <TextInput style={styles.input} value={author} onChangeText={setAuthor} placeholder="Author name" />

      <Text style={styles.label}>ISBN</Text>
      <TextInput style={styles.input} value={isbn} onChangeText={setIsbn} placeholder="ISBN" />

      <Text style={styles.label}>Published Date (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} value={publishedDate} onChangeText={setPublishedDate} placeholder="2023-01-01" />

      <Text style={styles.label}>Genre</Text>
      <TextInput style={styles.input} value={genre} onChangeText={setGenre} placeholder="Genre" />

      <View style={styles.button}>
        <Button title="Submit" onPress={onSubmit} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { marginTop: 12, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 6,
    marginTop: 6,
  },
  button: { marginTop: 24 },
});
