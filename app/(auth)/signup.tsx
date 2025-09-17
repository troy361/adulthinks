import { router } from 'expo-router';
import { Eye, EyeOff } from 'lucide-react-native';
import React, { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { ProgressStep, ProgressSteps } from 'react-native-progress-steps';

import { AvoidKeyboard } from '@/components/ui/avoid-keyboard';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList,
    ComboboxTrigger, ComboboxValue, OptionType
} from '@/components/ui/combobox';
import { DatePicker } from '@/components/ui/date-picker';
import { Text } from '@/components/ui/text';
import { useKeyboardHeight } from '@/hooks/useKeyboardHeight';
import { useThemeColor } from '@/hooks/useThemeColor';

import { Input } from '../../components/ui/input';
import { View } from '../../components/ui/view';

const frameworks: OptionType[] = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
];

export default function SignupScreen() {
  const [showPassword, setShowPassword] = React.useState(false);

  const [checked, setChecked] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [value, setValue] = useState<OptionType | null>(null);
  const muted = useThemeColor({}, "muted");
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        paddingTop: 30,
        paddingBottom: 20,
      }}
    >
      <ProgressSteps>
        <ProgressStep label="Account">
          <View style={{ gap: 16 }}>
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <Text variant="heading" style={{ marginBottom: 10 }}>
                Create Account
              </Text>
              <Text variant="caption">Sign up to get you started.</Text>
            </View>
            <Input
              variant="outline"
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Input
              variant="outline"
              placeholder="Enter your password"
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
            <Input
              variant="outline"
              placeholder="Confirm your password"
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
              flexDirection: "row",
              justifyContent: "center",
              marginTop: 30,
            }}
          >
            <Text>Already have an account? </Text>
            <Pressable onPress={() => router.push("/(auth)/login")}>
              <Text variant="link" style={{}}>
                Login
              </Text>
            </Pressable>
          </View>
        </ProgressStep>
        <ProgressStep label="Personal">
          <View style={{ gap: 16 }}>
            <Text
              variant="caption"
              style={{ textAlign: "center", marginBottom: 10 }}
            >
              We need some personal information to create your profile.
            </Text>

            <Input variant="outline" placeholder="First Name" />
            <Input variant="outline" placeholder="Last Name" />
            <Input variant="outline" placeholder="Middle Name" />
            <DatePicker
              variant="outline"
              label="Birthdate"
              value={selectedDate}
              onChange={setSelectedDate}
              placeholder="Choose a date"
            />

            {/* <Combobox value={value} onValueChange={setValue}>
              <ComboboxTrigger>
                <ComboboxValue placeholder="Select gender..." />
              </ComboboxTrigger>
              <ComboboxContent>
                <ComboboxList>
                  <ComboboxEmpty>No gender found.</ComboboxEmpty>
                  {frameworks.map((framework) => (
                    <ComboboxItem key={framework.value} value={framework.value}>
                      {framework.label}
                    </ComboboxItem>
                  ))}
                </ComboboxList>
              </ComboboxContent>
            </Combobox> */}
          </View>
        </ProgressStep>
        <ProgressStep label="Location">
          <View style={{ gap: 16 }}>
            <Text
              variant="caption"
              style={{ textAlign: "center", marginBottom: 10 }}
            >
              We need your location to find nearby offices.
            </Text>

            <Input variant="outline" placeholder="Street Address" />
            <Input variant="outline" placeholder="City" />
            <Input variant="outline" placeholder="Postal Code" />
            <Input variant="outline" placeholder="State/Province" />

            <Checkbox
              checked={checked}
              onCheckedChange={setChecked}
              label="I agree to the Terms and Conditions"
              labelStyle={{ fontSize: 16 }}
            />
          </View>
        </ProgressStep>
      </ProgressSteps>

      {/* <View
        style={{
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 40,
        }}
      >
        <Text variant="heading" style={{ marginBottom: 10 }}>
          Create Account
        </Text>
        <Text variant="caption" style={{}}>
          Sign up to get you started.
        </Text>
      </View> */}

      {/* <Button style={{ marginTop: 30, marginBottom: 30 }}>Continue</Button> */}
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
