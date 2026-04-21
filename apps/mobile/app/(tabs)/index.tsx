import { ScrollView, View, Text, Image, Pressable, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCategories, useFeaturedProducts } from '@commerce/api-client';
import { formatPrice } from '@commerce/utils';

export default function HomeScreen() {
  const { data: featured = [] } = useFeaturedProducts();
  const { data: categories = [] } = useCategories();

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Announcement strip */}
        <View className="bg-ink py-2.5">
          <Text className="text-white text-[10px] tracking-[2px] text-center uppercase">
            Sign up and get 20% off · Free shipping over $100
          </Text>
        </View>

        {/* Top header */}
        <View className="px-5 pt-4 pb-4 flex-row items-center justify-between">
          <Text className="text-3xl" style={{ fontFamily: 'Fraunces', letterSpacing: -0.5 }}>
            commerce
          </Text>
          <View className="flex-row gap-1">
            <Pressable className="p-2">
              <Ionicons name="search-outline" size={22} color="#1a1a1a" />
            </Pressable>
            <Pressable className="p-2">
              <Ionicons name="heart-outline" size={22} color="#1a1a1a" />
            </Pressable>
          </View>
        </View>

        {/* Chapter label */}
        <View className="px-5 mb-3 flex-row items-center">
          <View className="w-6 h-px bg-ink/30 mr-3" />
          <Text className="text-[10px] tracking-[2px] uppercase text-ink-muted">
            Ch. 01 — FW/25 · Atelier Nord
          </Text>
        </View>

        {/* Hero */}
        <View className="px-5">
          <View className="rounded-xl overflow-hidden bg-surface-alt">
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200' }}
              className="w-full h-80"
              resizeMode="cover"
            />
            <View className="p-6">
              <Text className="text-xs uppercase tracking-[3px] text-brand-600 mb-2">
                New season
              </Text>
              <Text className="text-3xl leading-[1.05]" style={{ fontFamily: 'Fraunces' }}>
                Quiet pieces for{' '}
                <Text style={{ fontStyle: 'italic', color: '#d4501f' }}>loud</Text> living.
              </Text>
              <Text className="text-ink-soft text-sm mt-4 leading-5">
                Considered essentials made from natural fibres.
              </Text>
              <Link href="/shop" asChild>
                <Pressable className="bg-ink self-start rounded-full flex-row items-center pl-5 pr-1.5 py-1.5 mt-6">
                  <Text className="text-white font-medium mr-3">Shop new arrivals</Text>
                  <View className="h-9 w-9 rounded-full bg-brand-500 items-center justify-center">
                    <Ionicons name="arrow-up-outline" size={16} color="white" style={{ transform: [{ rotate: '45deg' }] }} />
                  </View>
                </Pressable>
              </Link>
            </View>
          </View>
        </View>

        {/* Stats strip */}
        <View className="mt-8 px-5 flex-row gap-4">
          {[
            { v: '200+', l: 'Brands' },
            { v: '2,000+', l: 'Products' },
            { v: '30,000+', l: 'Customers' },
          ].map((s) => (
            <View key={s.l} className="flex-1">
              <Text className="text-2xl leading-none" style={{ fontFamily: 'Fraunces' }}>
                {s.v}
              </Text>
              <Text className="text-[10px] tracking-[1.5px] uppercase text-ink-muted mt-1.5">
                {s.l}
              </Text>
            </View>
          ))}
        </View>

        {/* Categories */}
        <View className="mt-10 px-5">
          <View className="flex-row items-center justify-between mb-4 pb-3 border-b border-surface-border">
            <Text className="text-[10px] tracking-[2px] uppercase text-ink-muted">
              Ch. 02 — Collections
            </Text>
            <Text className="text-[10px] tracking-[2px] uppercase text-ink-muted">
              04 chapters
            </Text>
          </View>
          <FlatList
            data={categories}
            keyExtractor={(c) => c.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            ItemSeparatorComponent={() => <View className="w-3" />}
            renderItem={({ item, index }) => (
              <Link href={`/shop?category=${item.slug}`} asChild>
                <Pressable className="w-36">
                  <View className="relative">
                    <Image source={{ uri: item.image }} className="w-36 h-44 rounded-lg" />
                    <Text className="absolute top-2 left-2 text-white text-[10px] font-mono tracking-wider">
                      № {String(index + 1).padStart(2, '0')}
                    </Text>
                  </View>
                  <Text className="mt-3 text-lg" style={{ fontFamily: 'Fraunces' }}>
                    {item.name}
                  </Text>
                </Pressable>
              </Link>
            )}
          />
        </View>

        {/* Featured */}
        <View className="mt-10 px-5">
          <View className="flex-row items-center justify-between mb-4 pb-3 border-b border-surface-border">
            <Text className="text-[10px] tracking-[2px] uppercase text-ink-muted">
              Ch. 03 — Featured
            </Text>
            <Link href="/shop" asChild>
              <Pressable>
                <Text className="text-[10px] tracking-[2px] uppercase">View all ↗</Text>
              </Pressable>
            </Link>
          </View>
          <View className="flex-row flex-wrap -mx-1.5">
            {featured.slice(0, 4).map((p, i) => (
              <Link key={p.id} href={`/product/${p.slug}`} asChild>
                <Pressable className="w-1/2 px-1.5 mb-5">
                  <View className="relative">
                    <Image
                      source={{ uri: p.images[0]?.url }}
                      className="w-full h-56 rounded-lg bg-surface-alt"
                    />
                    <Text className="absolute top-2 left-2 text-white text-[9px] font-mono">
                      №{String(i + 1).padStart(2, '0')}
                    </Text>
                  </View>
                  {p.brand && (
                    <Text className="mt-3 text-[10px] tracking-[1.5px] uppercase text-ink-muted">
                      {p.brand}
                    </Text>
                  )}
                  <Text className="text-base leading-tight" style={{ fontFamily: 'Fraunces' }}>
                    {p.title}
                  </Text>
                  <Text className="text-xs text-ink-soft mt-1 font-mono">
                    {formatPrice(p.price)}
                  </Text>
                </Pressable>
              </Link>
            ))}
          </View>
        </View>

        {/* Manifesto banner */}
        <View className="mx-5 mt-6 bg-ink rounded-xl p-8">
          <Text className="text-[10px] tracking-[2px] uppercase text-white/50 mb-3">
            Manifesto
          </Text>
          <Text className="text-3xl leading-tight text-white" style={{ fontFamily: 'Fraunces' }}>
            Made with care.{'\n'}Built to <Text style={{ color: '#f08a5b' }}>last.</Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
