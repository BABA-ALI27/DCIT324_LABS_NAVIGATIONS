import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const announcements = [
  { id: '1', title: 'Library Hours Extended', date: 'Aug 1', description: 'The library will now be open until 10pm on weekdays.' },
  { id: '2', title: 'Career Fair', date: 'Aug 4', description: 'Meet recruiters from top companies in the campus hall.' },
  { id: '3', title: 'Club Registration', date: 'Aug 8', description: 'Sign up for student clubs and societies in the lobby.' },
  { id: '4', title: 'Exam Review Sessions', date: 'Aug 12', description: 'Free review sessions are available for all core modules.' },
  { id: '5', title: 'Wellness Workshop', date: 'Aug 15', description: 'Attend a mental health and wellness workshop online.' },
];

const AnnouncementsScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Announcements</Text>
      {announcements.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.date}>{item.date}</Text>
          <Text>{item.description}</Text>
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
  itemTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  date: {
    marginBottom: 6,
    color: '#555',
  },
});

export default AnnouncementsScreen;
