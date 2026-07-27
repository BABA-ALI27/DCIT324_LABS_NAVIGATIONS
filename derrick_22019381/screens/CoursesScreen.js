import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const courses = [
  { code: 'DCIT308', title: 'Data Structures', credits: 3 },
  { code: 'DCIT324', title: 'Mobile App Development', credits: 3 },
  { code: 'MATHS122', title: 'Calculus II', credits: 4 },
  { code: 'DCIT310', title: 'System Administration', credits: 3 },
  { code: 'DCIT345', title: 'Engineering Communication', credits: 2 },
];

const CoursesScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Enrolled Courses</Text>
      {courses.map((course) => (
        <View key={course.code} style={styles.card}>
          <Text style={styles.courseCode}>{course.code}</Text>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <Text style={styles.courseCredits}>{course.credits} credit hours</Text>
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
  courseCode: {
    fontWeight: '700',
  },
  courseTitle: {
    marginTop: 4,
  },
  courseCredits: {
    marginTop: 6,
    color: '#555',
  },
});

export default CoursesScreen;
