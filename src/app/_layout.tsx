import { Fragment, useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Tabs } from 'expo-router';
import { useFonts } from 'expo-font';
import { Fraunces_600SemiBold, Fraunces_700Bold } from '@expo-google-fonts/fraunces';
import { DMSans_500Medium, DMSans_700Bold } from '@expo-google-fonts/dm-sans';
import * as SplashScreen from 'expo-splash-screen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { theme } from '@/theme';
SplashScreen.preventAutoHideAsync();

function CustomTabBar({ state, navigation }: any) {
  const insets = useSafeAreaInsets();
  const scale = useSharedValue(1);
  const buttonStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const labels = ['Home', 'Groups', 'Insights', 'You'];
  // Reanimated shared values are intentionally updated from press callbacks.
  // eslint-disable-next-line react-hooks/immutability
  const pressIn = () => { scale.value = withSpring(0.95); };
  // eslint-disable-next-line react-hooks/immutability
  const pressOut = () => { scale.value = withSpring(1); };
  return <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 10) }]}><View style={styles.tabRow}>{state.routes.map((route: any, index: number) => {
    const selected = state.index === index;
    const tab = <Pressable key={route.key} accessibilityRole="tab" accessibilityLabel={labels[index]} accessibilityState={{ selected }} style={styles.tab} onPress={() => navigation.navigate(route.name)}><Text style={[styles.tabText, selected && styles.selected]}>{labels[index]}</Text></Pressable>;
    return index === 2 ? <Fragment key={route.key}><View style={styles.addSpace} />{tab}</Fragment> : tab;
  })}</View><Animated.View style={[styles.addWrap, buttonStyle]}><Pressable accessibilityRole="button" accessibilityLabel="Add expense" onPressIn={pressIn} onPressOut={pressOut} style={styles.add}><Text style={styles.plus}>+</Text></Pressable></Animated.View></View>;
}
export default function RootLayout() {
  const [loaded] = useFonts({ Fraunces_600SemiBold, Fraunces_700Bold, DMSans_500Medium, DMSans_700Bold });
  useEffect(() => { if (loaded) SplashScreen.hideAsync(); }, [loaded]);
  if (!loaded) return null;
  return <Tabs tabBar={(props) => <CustomTabBar {...props} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: theme.colors.bg } }}><Tabs.Screen name="index" options={{ title: 'Home' }} /><Tabs.Screen name="groups" options={{ title: 'Groups' }} /><Tabs.Screen name="insights" options={{ title: 'Insights' }} /><Tabs.Screen name="you" options={{ title: 'You' }} /></Tabs>;
}
const styles = StyleSheet.create({ bar: { position: 'absolute', left: 0, right: 0, bottom: 0, minHeight: 76, paddingTop: 18, backgroundColor: theme.colors.cocoa, borderTopLeftRadius: 28, borderTopRightRadius: 28 }, tabRow: { height: 44, flexDirection: 'row', alignItems: 'center' }, tab: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 44 }, tabText: { color: theme.colors.bg, fontFamily: theme.fonts.body, fontSize: 12 }, selected: { color: theme.colors.gold, fontFamily: theme.fonts.bodyBold }, addSpace: { width: 64, height: 44 }, addWrap: { position: 'absolute', top: -24, left: '50%', marginLeft: -32 }, add: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.gold, borderWidth: 4, borderColor: theme.colors.bg }, plus: { fontFamily: theme.fonts.bodyBold, color: theme.colors.cocoa, fontSize: 36, lineHeight: 42, marginTop: -3 } });
