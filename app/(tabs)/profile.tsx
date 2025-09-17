import { router } from 'expo-router';
import React from 'react';
import { Pressable } from 'react-native';

import { ScrollView } from '@/components/ui/scroll-view';
import { Text } from '@/components/ui/text';
import { View } from '@/components/ui/view';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';

export default function ProfileScreen() {
    const bottom = useBottomTabBarHeight();
  
  return (
    <ScrollView
      className="flex-1"
      contentContainerStyle={{ paddingBottom: bottom }}
      showsVerticalScrollIndicator={false}
    >
      <View className="px-5 pt-16 pb-5">
        <View className="flex-row items-center justify-between">
          <Text variant='heading'>Profile</Text>
        </View>
      </View>

      <Pressable className="items-center justify-center flex-1" onPress={() => router.push('/onboarding')}>
        <Text>Logout</Text>
      </Pressable>
    </ScrollView>
  );
}
