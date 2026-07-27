import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';

const events = [
  { id: '1', title: 'Freshers Meet', date: 'Aug 2', description: 'Join fellow students for games, food, and campus introductions.' },
  { id: '2', title: 'Hackathon Weekend', date: 'Aug 6', description: 'A 48-hour coding event for all students with prizes available.' },
  { id: '3', title: 'Study Group Session', date: 'Aug 9', description: 'Group review of midterm topics hosted in the library.' },
  { id: '4', title: 'Sports Day', date: 'Aug 13', description: 'Interdepartmental competitions including football and relay races.' },
  { id: '5', title: 'Guest Lecture', date: 'Aug 18', description: 'A talk on mobile app design from a visiting software engineer.' },
];

const FeedScreen = ({ navigation }) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Campus Feed</Text>
      {events.map((event) => (
        <Pressable
          key={event.id}
          style={styles.card}
          onPress={() => navigation.navigate('EventDetails', { event })}
        >
          <Text style={styles.eventTitle}>{event.title}</Text>
          <Text style={styles.date}>{event.date}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  card: {
    marginBottom: 14,
    padding: 14,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  date: {
    marginTop: 6,
    color: '#555',
  },
});

export default FeedScreen;
