import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const EventDetailsScreen = ({ route, navigation }) => {
  const event = route.params?.event;

  if (!event) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>No event details available.</Text>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.date}>{event.date}</Text>
      <Text style={styles.description}>{event.description}</Text>
      <View style={styles.buttonContainer}>
        <Button title="Back" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  date: {
    marginBottom: 12,
    color: '#555',
  },
  description: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 24,
  },
  buttonContainer: {
    width: '40%',
  },
  message: {
    fontSize: 16,
    marginBottom: 16,
  },
});

export default EventDetailsScreen;
