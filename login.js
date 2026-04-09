import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
 
export default function Login({ setIsLoggedIn, setScreen, user }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
 
  const handleLogin = () => {
    if (!user) {
      alert("No account found. Please sign up first.");
      return;
    }
 
    if (
      email.trim() === user.email &&
      password.trim() === user.password
    ) {
      setIsLoggedIn(true);
    } else {
      alert("Invalid email or password");
    }
  };
 
  return (
<View style={styles.container}>
<Text style={styles.title}>Login</Text>
 
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
 
      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />
 
      <Button title="Login" onPress={handleLogin} />
 
      <Text onPress={() => setScreen('signup')} style={styles.link}>
        Don't have an account? Sign Up
</Text>
</View>
  );
}
 
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  link: { marginTop: 15, color: 'blue', textAlign: 'center' },
});