import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { ProfileContext } from '../contexts/ProfileContext';

const EditProfileScreen = ({ route, navigation }) => {
  const { profile, setProfile } = useContext(ProfileContext);
  const initial = route.params?.profile || profile;

  const [name, setName] = useState(initial.name);
  const [bio, setBio] = useState(initial.bio);
  const [programme, setProgramme] = useState(initial.programme);

  useEffect(() => {
    setName(initial.name);
    setBio(initial.bio);
    setProgramme(initial.programme);
  }, [initial]);

  const handleSave = () => {
    setProfile({
      ...profile,
      name: name.trim() || profile.name,
      bio: bio.trim() || profile.bio,
      programme: programme.trim() || profile.programme,
    });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />
      <Text style={styles.label}>Programme</Text>
      <TextInput style={styles.input} value={programme} onChangeText={setProgramme} />
      <Text style={styles.label}>Bio</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        value={bio}
        onChangeText={setBio}
        multiline
        numberOfLines={4}
      />
      <View style={styles.buttonContainer}>
        <Button title="Save" onPress={handleSave} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  label: {
    fontWeight: '600',
    marginTop: 12,
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    marginTop: 8,
  },
  multiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    marginTop: 24,
  },
});

export default EditProfileScreen;
