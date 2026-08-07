/**
 * @format
 */

import React, { useState } from 'react';
import { StyleSheet, View, KeyboardAvoidingView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Input, Button, Text, Image } from 'react-native-elements';
import { auth } from '../firebase';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const signUp = () => {
    if (name && email && password) {
      setSubmitting(true);
      auth
        .createUserWithEmailAndPassword(email, password)
        .then((authUser) => {
          clearInput();
          authUser.user.updateProfile({
            displayName: name,
          });
        })
        .catch((error) => {
          alert(error.message);
        })
        .finally(() => {
          setSubmitting(false);
        });
    } else {
      alert('Please fill in all fields.');
      setSubmitting(false);
    }
  };

  const clearInput = () => {
    alert('Registration successful! Please log in.');
    setName('');
    setEmail('');
    setPassword('');
    navigation.navigate('Login');
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <StatusBar style="light" />
      <Image
        source={{
          uri: 'https://u7.uidownload.com/vector/759/173/vector-leather-wallet-icon-psd-psd.jpg',
        }}
        style={{ width: 300, height: 300, marginBottom: 50 }}
      />
      <Text h4 style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        Register
      </Text>
      <View style={styles.inputContainer}>
        <Input value={name} onChangeText={setName} type="text" placeholder="Name" autoFocus />
        <Input value={email} onChangeText={setEmail} type="email" placeholder="Email" />
        <Input
          value={password}
          onChangeText={setPassword}
          type="password"
          placeholder="Password"
          secureTextEntry
        />
        <Button disabled={submitting} title="Register" onPress={signUp} />
        <Button title="Back to Login" type="outline" containerStyle={{ marginTop: 10 }} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    backgroundColor: 'white',
  },
  inputContainer: {
    width: 300,
  },
  button: {
    width: 300,
    marginTop: 10,
  },
});
