import React, {useState} from 'react'
import { StyleSheet, View, Text, KeyboardAvoidingView } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import {Image, Input, Button} from 'react-native-elements';


export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const signIn = () => {
    setSubmitting(true);

    if (!email || !password) {
      alert('Please enter both email and password.');
      setSubmitting(false);
      return;
    }
    // Handle sign-in logic here
    setSubmitting(false);
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <StatusBar style="light" />
      <Image
        source={{ uri: 'https://u7.uidownload.com/vector/759/173/vector-leather-wallet-icon-psd-psd.jpg' }}
        style={{ width: 300, height: 300, marginBottom: 50 }}
      />
      <View style={styles.inputContainer}>
        <Input value={email} onChangeText={setEmail} type="email" placeholder="Email" />
        <Input value={password} onChangeText={setPassword} type="password" placeholder="Password" secureTextEntry />
        <Button disabled={submitting} title="Login" onPress={signIn} />
        <Button title="Register" type="outline" containerStyle={{ marginTop: 10 }} />
      </View>
    </KeyboardAvoidingView>
  )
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
  })
  