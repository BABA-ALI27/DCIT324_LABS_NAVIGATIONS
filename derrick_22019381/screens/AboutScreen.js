import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AboutScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Connect</Text>
      <Text style={styles.text}>A lightweight mobile app demo showing stack, tab, and drawer navigation.</Text>
      <Text style={styles.profileHeading}>Developer</Text>
      <Text style={styles.text}>Derrick</Text>
      <Text style={styles.text}>22019381</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 12,
  },
  profileHeading: {
    fontSize: 18,
    marginTop: 24,
    fontWeight: '600',
  },
  text: {
    fontSize: 16,
    marginTop: 6,
  },
});

export default AboutScreen;
