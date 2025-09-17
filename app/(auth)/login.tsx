import { router } from 'expo-router';
import { Eye, EyeOff } from 'lucide-react-native';
import React, { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { AvoidKeyboard } from '@/components/ui/avoid-keyboard';
import { BottomSheet, useBottomSheet } from '@/components/ui/bottom-sheet';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { View } from '@/components/ui/view';
import { useKeyboardHeight } from '@/hooks/useKeyboardHeight';
import { useThemeColor } from '@/hooks/useThemeColor';

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  

  const [checked, setChecked] = useState(false);
  const { isVisible, open, close } = useBottomSheet();


  const { keyboardHeight, isKeyboardVisible, keyboardAnimationDuration } =
    useKeyboardHeight();

  const muted = useThemeColor({}, "muted");

  //Validation
  const emailError =
    email && !email.includes("@") ? "Please enter a valid email address" : "";
  const passwordError =
    password && password.length < 6
      ? "Password must be at least 6 characters"
      : "";

  //Async Supabase Handle Login
  const handleLogin = () => {
    router.push("/(tabs)");
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 20,
      }}
    >
      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 40,
        }}
      >
        <Text variant="heading" style={{ marginBottom: 10 }}>
          Welcome Back
        </Text>
        <Text variant="caption" style={{}}>
          Please enter your credentials to continue.
        </Text>
      </View>

      <View style={{ gap: 16 }}>
        <Input
          variant="outline"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          autoComplete="email"
          keyboardType="email-address"
          error={emailError}
        />

        <Input
          variant="outline"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          error={passwordError}
          keyboardType="visible-password"
          secureTextEntry={!showPassword}
          rightComponent={
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              {showPassword ? (
                <EyeOff size={22} color={muted} />
              ) : (
                <Eye size={22} color={muted} />
              )}
            </Pressable>
          }
        />
      </View>

      <View
        style={{
          marginTop: 8,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Checkbox
          checked={checked}
          onCheckedChange={setChecked}
          label="Remember me"
          labelStyle={{ fontSize: 16 }}
        />

        <Pressable onPress={open}>
          <Text variant="link" style={{ textAlign: "right", fontSize: 15 }}>
            Forgot Password?
          </Text>
        </Pressable>

        <BottomSheet
          isVisible={isVisible}
          onClose={close}
          snapPoints={[0.6]}
        >
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 40,
            }}
          >
            <Text variant="heading" style={{ marginBottom: 10 }}>
              Forgot Password?
            </Text>
            <Text
              variant="caption"
              style={{ textAlign: "center", fontSize: 15 }}
            >
              Please enter your registered email address below. If you
              don&apos;t receive an email, please check your spam folder.
            </Text>
          </View>
          <Input variant="outline" placeholder="Email" />
          <Button style={{ marginTop: 20 }}>Send Reset Link</Button>
          <View style={{ marginTop: 20 }}>
            <Text
              variant="caption"
              style={{ textAlign: "center", fontSize: 15 }}
            >
              Remembered your password?{" "}
              <Text variant="link" onPress={close}>
                Login
              </Text>
            </Text>
          </View>
        </BottomSheet>
      </View>

      <Button style={{ marginTop: 30, marginBottom: 30 }} onPress={handleLogin}>
        Login
      </Button>

      <View style={styles.separatorContainer}>
        <View style={styles.separatorLine} />
        <Text style={styles.separatorText}>Or continue with</Text>
        <View style={styles.separatorLine} />
      </View>

      <Button variant="outline">Google</Button>

      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
          marginTop: 20,
        }}
      >
        <View style={{ flexDirection: "row" }}>
          <Text>Don&apos;t have an account? </Text>
          <Pressable onPress={() => router.push("/(auth)/signup")}>
            <Text variant="link">
              Sign Up
            </Text>
          </Pressable>
        </View>
      </View>

      <AvoidKeyboard />
    </View>
  );
}

const styles = StyleSheet.create({
  separatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#e0e0e0",
  },
  separatorText: {
    marginHorizontal: 16,
    color: "#666",
  },
});
