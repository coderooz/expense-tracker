/**
 * @format
 */
import React, { useState, useEffect, useLayoutEffect } from 'react';
import { StyleSheet, View, KeyboardAvoidingView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Image, Input, Text, Button } from 'react-native-elements';
import { auth } from '../firebase';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  const signIn = () => {
    setSubmitting(true);

    if (!email || !password) {
      alert('Please enter both email and password.');
      setSubmitting(false);
      return;
    }
    // Handle sign-in logic here

    auth
      .signInWithEmailAndPassword(email, password)
      .then(() => {
        clearInput();
      })
      .catch((error) => {
        alert(error.message);
        setSubmitting(false);
      });
  };

  const clearInput = () => {
    alert('User Login SuccessFull!');
    setEmail('');
    setPassword('');
    navigation.navigate('Home');
  };

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((authUser) => {
      if (authUser) {
        navigation.replace('Home');
      }
      setLoading(false);
    });
    return unsubscribe;
  }, [navigation, setLoading]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: !loading ? 'Login' : 'Loading...',
    });
  }, [navigation, loading]);

  if (loading) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <Image
          source={{
            uri: 'https://u7.uidownload.com/vector/759/173/vector-leather-wallet-icon-psd-psd.jpg',
          }}
          style={{ width: 300, height: 300, marginBottom: 50 }}
        />
        <Text h4>Loading</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <StatusBar style="light" />
      <Image
        source={{
          uri: 'https://u7.uidownload.com/vector/759/173/vector-leather-wallet-icon-psd-psd.jpg',
        }}
        style={{ width: 300, height: 300, marginBottom: 50 }}
      />
      <View style={styles.inputContainer}>
        <Input value={email} onChangeText={setEmail} type="email" placeholder="Email" />
        <Input
          value={password}
          onChangeText={setPassword}
          type="password"
          placeholder="Password"
          onSubmitEditing={signIn}
          secureTextEntry
        />
        <Button disabled={submitting} title="Login" onPress={signIn} />
        <Button
          title="Register"
          type="outline"
          containerStyle={{ marginTop: 10 }}
          onPress={() => navigation.navigate('Register')}
        />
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
