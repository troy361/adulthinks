import { router } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { View } from '@/components/ui/view';

export default function ForgotPasswordScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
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
        <Text variant="caption" style={{ textAlign: "center", fontSize: 15 }}>
          Please enter your registered email address below. If you don&apos;t
          receive an email, please check your spam folder.
        </Text>
      </View>
      <Input variant="outline" placeholder="Email" />
      <Button style={{ marginTop: 20 }}>Send Reset Link</Button>
      <View style={{ marginTop: 20 }}>
        <Text variant="caption" style={{ textAlign: "center", fontSize: 15 }}>
          Remembered your password?{" "}
          <Text variant="link" onPress={() => router.push("/(auth)/login")}>
            Login
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
