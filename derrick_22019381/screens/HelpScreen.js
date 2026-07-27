import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const faqs = [
  { question: 'How do I edit my profile?', answer: 'Go to the Profile tab and tap the Edit Profile button.' },
  { question: 'Where do I find announcements?', answer: 'Open the drawer and select Announcements.' },
  { question: 'How can I see event details?', answer: 'Tap any event in the Home feed to view its details.' },
];

const HelpScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Help & Support</Text>
      {faqs.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.question}>{item.question}</Text>
          <Text style={styles.answer}>{item.answer}</Text>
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
  question: {
    fontWeight: '600',
    marginBottom: 6,
  },
  answer: {
    color: '#444',
  },
});

export default HelpScreen;
