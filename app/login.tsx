import React, { useState } from 'react';
import { View } from 'react-native';
// 1. React Native Paper වලින් අපිට ඕන components ටික 'import' කරගන්නවා
import { Button, Text, TextInput } from 'react-native-paper';

// 1. අපේ Firebase 'engine' එකෙන් 'auth' 'service' එක 'import' කරගන්න
import { auth } from '../firebaseConfig';

// 2. 'Firebase' වලින් 'sign in' 'function' එක 'import' කරගන්න
import { signInWithEmailAndPassword } from 'firebase/auth';

// --- මේ 'line' එක 'add' කරගන්න ---
// 'Sign Up' (create user) 'function' එක

export default function LoginScreen() {
    // 1. 'email' එක මතක තියාගන්න 'state' variable එක
    const [email, setEmail] = useState(''); 
    // 2. 'password' එක මතක තියාගන්න 'state' variable එක
    const [password, setPassword] = useState('');

    // 'Login' 'button' එක 'press' කරාම 'run' වෙන 'function' එක
    const handleLogin = async () => {
        try {
            // 'auth' 'service' එකට 'email' සහ 'password' දීලා 'sign in' වෙන්න 'try' කරනවා
            await signInWithEmailAndPassword(auth, email, password);
            console.log('User logged in successfully!');
            // -----------------------------------------------------------------
            // !! Success !! 
            // මෙතන තමයි අපි 'login' වුනාට පස්සේ 'Home Screen' එකට 'navigate' කරන 'code' එක දාන්නේ
            // -----------------------------------------------------------------

        } catch (error:any) {
            // 'Error' එකක් ආවොත් (password වැරදි නම්, user නැත්නම්) 'console' එකේ 'show' කරනවා
            console.error('Login Error: ', error.message);
        }
    };
  return (
    // 2. 'View' එකක් කියන්නේ 'container' එකක්.
    <View style={{ flex: 1, justifyContent: 'center', padding: 16 }}>
      
      {/* 3. ලස්සන 'Title' එකක් දානවා */}
      <Text variant="headlineMedium" style={{ textAlign: 'center', marginBottom: 24 }}>
        Welcome Back!
      </Text>

      {/* 4. 'Email' එක 'type' කරන්න 'TextInput' එකක් */}
      <TextInput
        label="Email"
        mode="outlined" // 'outlined' කියන්නේ ලස්සන 'border' එකක් එක්ක එන 'style' එක
        style={{ marginBottom: 12 }}
        value={email}
        onChangeText={text => setEmail(text)}
      />

      {/* 5. 'Password' එක 'type' කරන්න 'TextInput' එකක් */}
      <TextInput
        label="Password"
        mode="outlined"
        secureTextEntry // මේක 'true' නිසා 'password' එක 'type' කරද්දී 'dots' පෙන්වන්නේ
        style={{ marginBottom: 20 }}
        value={password}
        onChangeText={text => setPassword(text)}
      />

      {/* 6. 'Login' 'Button' එක */}
      <Button mode="contained" onPress={handleLogin}>
        Login
      </Button>
      
      {/* 7. 'Sign Up' 'Button' එක (මේක 'text' 'style' එකේ) */}
      <Button mode="text" onPress={() => console.log('Sign Up pressed')} style={{ marginTop: 12 }}>
        Don't have an account? Sign Up
      </Button>

    </View>
  );
}

