import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const timetable = [
  { id: '1', day: 'Monday', time: '09:00 - 10:30', course: 'Data Structures', venue: 'Room 101' },
  { id: '2', day: 'Tuesday', time: '11:00 - 12:30', course: 'Mobile App Development', venue: 'Lab 2' },
  { id: '3', day: 'Wednesday', time: '13:00 - 14:30', course: 'Probability & Statistics', venue: 'Room 203' },
  { id: '4', day: 'Thursday', time: '14:45 - 16:15', course: 'Engineering Communication', venue: 'Room 118' },
  { id: '5', day: 'Friday', time: '10:00 - 11:30', course: 'Calculus II', venue: 'Room 210' },
];

const TimetableScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Weekly Timetable</Text>
      {timetable.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.event}>{item.day}</Text>
          <Text>{item.time}</Text>
          <Text>{item.course}</Text>
          <Text style={styles.venue}>{item.venue}</Text>
        </View>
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
  event: {
    fontWeight: '700',
    marginBottom: 4,
  },
  venue: {
    marginTop: 6,
    color: '#555',
  },
});

export default TimetableScreen;
