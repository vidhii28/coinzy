import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { quickAddCategories } from '@/data/categories';
import { theme } from '@/theme';
// Small reusable buttons use a spring press response and do not add an expense yet.
export function QuickAddChips({ items }: { items: string[] }) {
  return <View style={styles.row}>{items.map((item, i) => <Chip key={item} label={item} color={i % 2 ? theme.colors.mint : theme.colors.peach} />)}</View>;
}
function Chip({ label, color }: { label: string; color: string }) {
  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  // These callbacks update Reanimated values directly for responsive feedback.
  // eslint-disable-next-line react-hooks/immutability
  const pressIn = () => { scale.value = withSpring(0.95); };
  // eslint-disable-next-line react-hooks/immutability
  const pressOut = () => { scale.value = withSpring(1); };
  return <Animated.View style={[styles.flex, style]}><Pressable accessibilityRole="button" accessibilityLabel={`Quick add ${label}`} onPress={() => router.push({ pathname: '/add-expense', params: { title: label, category: quickAddCategories[label] } })} onPressIn={pressIn} onPressOut={pressOut} style={[styles.chip, { backgroundColor: color }]}><Text style={styles.text}>+ {label}</Text></Pressable></Animated.View>;
}
const styles = StyleSheet.create({ row: { flexDirection: 'row', gap: 8 }, flex: { flex: 1 }, chip: { minHeight: 44, justifyContent: 'center', alignItems: 'center', borderRadius: theme.radius.round }, text: { fontFamily: theme.fonts.body, fontSize: 13, color: theme.colors.cocoa } });
