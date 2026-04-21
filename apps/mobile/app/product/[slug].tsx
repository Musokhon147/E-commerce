import { useState } from 'react';
import { ScrollView, View, Text, Image, Pressable } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useProduct } from '@commerce/api-client';
import { formatPrice } from '@commerce/utils';
import { useCart } from '@/store/cart';

export default function ProductScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { data: product, isLoading } = useProduct(slug);
  const add = useCart((s) => s.add);
  const [variantId, setVariantId] = useState<string | null>(null);

  if (isLoading) return <View className="flex-1 items-center justify-center"><Text>Loading…</Text></View>;
  if (!product) return <View className="flex-1 items-center justify-center"><Text>Not found</Text></View>;

  function handleAdd() {
    const v = product!.variants.find((x) => x.id === variantId) ?? product!.variants[0];
    if (!v) return;
    add({ productId: product!.id, variantId: v.id, quantity: 1 });
  }

  return (
    <View className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <Image source={{ uri: product.images[0]?.url }} className="w-full h-96 bg-surface-alt" />
        <View className="px-5 pt-5">
          {product.brand && <Text className="text-xs uppercase tracking-widest text-ink-muted">{product.brand}</Text>}
          <Text className="text-2xl font-semibold mt-1">{product.title}</Text>
          <Text className="text-xl font-medium mt-2">{formatPrice(product.price)}</Text>
          <Text className="text-ink-soft mt-4 leading-6">{product.description}</Text>

          <Text className="font-medium mt-6 mb-3">Size</Text>
          <View className="flex-row flex-wrap gap-2">
            {product.variants.map((v) => {
              const active = variantId === v.id;
              return (
                <Pressable
                  key={v.id}
                  onPress={() => v.inStock && setVariantId(v.id)}
                  disabled={!v.inStock}
                  className={`px-4 h-10 rounded-md border items-center justify-center ${
                    active ? 'bg-ink border-ink' : 'border-surface-border'
                  } ${!v.inStock ? 'opacity-40' : ''}`}
                >
                  <Text className={active ? 'text-white' : 'text-ink'}>{v.name}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-surface-border px-5 py-4">
        <Pressable onPress={handleAdd} className="bg-brand-600 h-12 rounded-full items-center justify-center">
          <Text className="text-white font-medium">Add to bag</Text>
        </Pressable>
      </View>
    </View>
  );
}
