import { View, Text, FlatList, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, useLocalSearchParams } from 'expo-router';
import { useCategories, useProducts } from '@commerce/api-client';
import { formatPrice } from '@commerce/utils';

export default function ShopScreen() {
  const { category } = useLocalSearchParams<{ category?: string }>();
  const { data: categories = [] } = useCategories();
  const categoryId = categories.find((c) => c.slug === category)?.id;
  const { data } = useProducts({ categoryId });

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <View className="px-5 pt-2 pb-4">
        <Text className="text-3xl font-semibold">Shop</Text>
        <Text className="text-ink-soft text-sm mt-1">{data ? `${data.total} products` : ' '}</Text>
      </View>

      <FlatList
        horizontal
        data={[{ id: '', slug: '', name: 'All' }, ...categories]}
        keyExtractor={(c) => c.id || 'all'}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
        style={{ flexGrow: 0, marginBottom: 12 }}
        renderItem={({ item }) => {
          const active = (category ?? '') === item.slug;
          return (
            <Link href={item.slug ? `/shop?category=${item.slug}` : '/shop'} asChild>
              <Pressable
                className={`px-4 h-9 rounded-full justify-center border ${
                  active ? 'bg-ink border-ink' : 'border-surface-border'
                }`}
              >
                <Text className={`text-sm ${active ? 'text-white' : 'text-ink-soft'}`}>{item.name}</Text>
              </Pressable>
            </Link>
          );
        }}
      />

      <FlatList
        data={data?.items ?? []}
        keyExtractor={(p) => p.id}
        numColumns={2}
        contentContainerStyle={{ padding: 20 }}
        columnWrapperStyle={{ gap: 12 }}
        ItemSeparatorComponent={() => <View className="h-5" />}
        renderItem={({ item }) => (
          <Link href={`/product/${item.slug}`} asChild>
            <Pressable className="flex-1">
              <Image source={{ uri: item.images[0]?.url }} className="w-full h-56 rounded-xl bg-surface-alt" />
              <Text className="mt-2 text-sm font-medium" numberOfLines={1}>{item.title}</Text>
              <Text className="text-sm text-ink-soft">{formatPrice(item.price)}</Text>
            </Pressable>
          </Link>
        )}
      />
    </SafeAreaView>
  );
}
