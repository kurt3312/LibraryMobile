import React from 'react';
import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
  const { title, author, isbn, publishedDate, genre } = route.params || {};

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Submission Successful!</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Title:</Text><Text style={styles.value}>{title}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Author:</Text><Text style={styles.value}>{author}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>ISBN:</Text><Text style={styles.value}>{isbn}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Published Date:</Text><Text style={styles.value}>{publishedDate}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Genre:</Text><Text style={styles.value}>{genre}</Text>
      </View>

      <View style={{ marginTop: 24 }}>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  heading: { fontSize: 20, fontWeight: '700', marginBottom: 20 },
  row: { flexDirection: 'row', marginBottom: 10 },
  label: { width: 140, fontWeight: '600' },
  value: { flex: 1 },
});
