import { View, Text, FlatList, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { products } from '@commerce/api-client';
import { formatPrice } from '@commerce/utils';
import { useCart } from '@/store/cart';

export default function CartScreen() {
  const { items, remove, setQuantity } = useCart();

  const lines = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      if (!product || !variant) return null;
      return { item, product, variant, total: variant.price.amount * item.quantity };
    })
    .filter((x): x is NonNullable<typeof x> => !!x);

  const subtotal = lines.reduce((a, l) => a + l.total, 0);
  const currency = lines[0]?.variant.price.currency ?? 'USD';

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <View className="px-5 pt-2 pb-4">
        <Text className="text-3xl font-semibold">Bag</Text>
      </View>

      {lines.length === 0 ? (
        <View className="flex-1 items-center justify-center px-8">
          <Text className="text-xl">Your bag is empty</Text>
          <Text className="text-ink-soft mt-2 text-center">Browse the shop and add something you love.</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={lines}
            keyExtractor={(l) => l.variant.id}
            contentContainerStyle={{ paddingHorizontal: 20 }}
            ItemSeparatorComponent={() => <View className="h-px bg-surface-border my-4" />}
            renderItem={({ item: l }) => (
              <View className="flex-row gap-4">
                <Image source={{ uri: l.product.images[0]?.url }} className="w-20 h-24 rounded-lg bg-surface-alt" />
                <View className="flex-1">
                  <Text className="font-medium" numberOfLines={1}>{l.product.title}</Text>
                  <Text className="text-xs text-ink-muted mt-1">{l.variant.name}</Text>
                  <View className="flex-row items-center justify-between mt-3">
                    <View className="flex-row items-center border border-surface-border rounded-full">
                      <Pressable onPress={() => setQuantity(l.variant.id, Math.max(0, l.item.quantity - 1))} className="w-8 h-8 items-center justify-center">
                        <Text>−</Text>
                      </Pressable>
                      <Text className="w-6 text-center text-sm">{l.item.quantity}</Text>
                      <Pressable onPress={() => setQuantity(l.variant.id, l.item.quantity + 1)} className="w-8 h-8 items-center justify-center">
                        <Text>+</Text>
                      </Pressable>
                    </View>
                    <Text className="font-medium">{formatPrice({ amount: l.total, currency: l.variant.price.currency })}</Text>
                  </View>
                  <Pressable onPress={() => remove(l.variant.id)} className="mt-2">
                    <Text className="text-xs text-ink-muted">Remove</Text>
                  </Pressable>
                </View>
              </View>
            )}
          />
          <View className="px-5 py-4 border-t border-surface-border">
            <View className="flex-row justify-between mb-3">
              <Text className="text-ink-soft">Subtotal</Text>
              <Text className="font-medium">{formatPrice({ amount: subtotal, currency })}</Text>
            </View>
            <Pressable className="bg-brand-600 h-12 rounded-full items-center justify-center">
              <Text className="text-white font-medium">Checkout</Text>
            </Pressable>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
