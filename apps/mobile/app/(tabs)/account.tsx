import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AccountScreen() {
  const items = ['Orders', 'Addresses', 'Wishlist', 'Settings', 'Help'];
  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <View className="px-5 pt-2 pb-6">
        <Text className="text-3xl font-semibold">Account</Text>
        <Text className="text-ink-soft mt-1">Sign in to view your orders and saved items.</Text>
      </View>
      <Pressable className="mx-5 bg-ink h-12 rounded-full items-center justify-center mb-6">
        <Text className="text-white font-medium">Sign in</Text>
      </Pressable>
      <View className="border-t border-surface-border">
        {items.map((label) => (
          <Pressable key={label} className="px-5 py-4 border-b border-surface-border">
            <Text className="text-base">{label}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}
