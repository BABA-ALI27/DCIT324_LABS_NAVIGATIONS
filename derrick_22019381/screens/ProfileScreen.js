import React, { useContext } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { ProfileContext } from '../contexts/ProfileContext';

const ProfileScreen = ({ navigation }) => {
  const { profile } = useContext(ProfileContext);

  const handleEdit = () => {
    navigation.navigate('EditProfile', { profile });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile</Text>
      <Text style={styles.label}>Name</Text>
      <Text style={styles.value}>{profile.name}</Text>
      <Text style={styles.label}>Index Number</Text>
      <Text style={styles.value}>{profile.indexNumber}</Text>
      <Text style={styles.label}>Programme</Text>
      <Text style={styles.value}>{profile.programme}</Text>
      <Text style={styles.label}>Level</Text>
      <Text style={styles.value}>{profile.level}</Text>
      <View style={styles.buttonContainer}>
        <Button title="Edit Profile" onPress={handleEdit} />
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
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 16,
  },
  label: {
    marginTop: 12,
    color: '#555',
    fontWeight: '600',
  },
  value: {
    fontSize: 16,
    marginTop: 4,
  },
  buttonContainer: {
    marginTop: 30,
  },
});

export default ProfileScreen;
