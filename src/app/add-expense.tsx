import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { categories } from '@/data/categories';
import { useExpenses } from '@/store/ExpenseContext';
import { parseToMinor } from '@/utils/money';
import { theme } from '@/theme';

const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'];

export default function AddExpenseScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ title?: string; category?: string }>();
  const { addExpense } = useExpenses();
  const [amountText, setAmountText] = useState('');
  const [title, setTitle] = useState(params.title ?? '');
  const [category, setCategory] = useState(params.category ?? '');
  const amountMinor = parseToMinor(amountText);
  const canSave = amountMinor > 0 && Boolean(title.trim() || category);

  function pressKey(key: string) {
    if (key === '⌫') { setAmountText((current) => current.slice(0, -1)); return; }
    if (key === '.') {
      if (!amountText.includes('.')) setAmountText((current) => `${current || '0'}.`);
      return;
    }
    const decimals = amountText.split('.')[1];
    if (decimals !== undefined && decimals.length >= 2) return;
    setAmountText((current) => current === '0' ? key : `${current}${key}`);
  }

  function save() {
    if (!canSave) return;
    addExpense({ title: title.trim() || category, category: category || 'Other', amountMinor });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  }

  return <View style={[styles.screen, { paddingTop: insets.top + 4, paddingBottom: insets.bottom + 8 }]}>
    <View style={styles.top}><Pressable accessibilityRole="button" accessibilityLabel="Close add expense" onPress={() => router.back()} style={styles.close}><Text style={styles.closeText}>×</Text></Pressable><Text style={styles.topTitle}>Add expense</Text><View style={styles.closePlaceholder} /></View>
    <Text accessibilityLabel={`Amount ${amountText || 'zero'} rupees`} style={styles.amount}>₹{amountText || '0'}</Text>
    <TextInput value={title} onChangeText={setTitle} placeholder="What was it for?" placeholderTextColor={theme.colors.muted} style={styles.titleInput} maxLength={60} returnKeyType="done" />
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll} contentContainerStyle={styles.categories}>
      {categories.map(({ name }, index) => <Pressable key={name} accessibilityRole="button" accessibilityLabel={`Category ${name}`} accessibilityState={{ selected: category === name }} onPress={() => setCategory(name)} style={[styles.category, { backgroundColor: index % 2 ? theme.colors.mint : theme.colors.peach }, category === name && styles.categorySelected]}><Text style={styles.categoryText}>{name}</Text></Pressable>)}
    </ScrollView>
    <View style={styles.keypad}>{Array.from({ length: 4 }, (_, row) => <View key={row} style={styles.keyRow}>{keys.slice(row * 3, row * 3 + 3).map((key) => <KeyButton key={key} label={key} onPress={() => pressKey(key)} />)}</View>)}</View>
    <Pressable accessibilityRole="button" accessibilityLabel="Save expense" accessibilityState={{ disabled: !canSave }} disabled={!canSave} onPress={save} style={[styles.save, !canSave && styles.saveDisabled]}><Text style={styles.saveText}>Save</Text></Pressable>
  </View>;
}

// Each keypad key gets the same small spring press response.
function KeyButton({ label, onPress }: { label: string; onPress: () => void }) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  // Reanimated shared values are intentionally changed by the press callbacks.
  // eslint-disable-next-line react-hooks/immutability
  const pressIn = () => { scale.value = withSpring(0.95); };
  // eslint-disable-next-line react-hooks/immutability
  const pressOut = () => { scale.value = withSpring(1); };
  return <Animated.View style={[styles.keyWrap, animatedStyle]}><Pressable accessibilityRole="button" accessibilityLabel={label === '⌫' ? 'Backspace' : label} onPress={onPress} onPressIn={pressIn} onPressOut={pressOut} style={styles.key}><Text style={styles.keyText}>{label}</Text></Pressable></Animated.View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.bg, paddingHorizontal: 20 },
  top: { height: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  close: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.card },
  closeText: { color: theme.colors.cocoa, fontFamily: theme.fonts.bodyBold, fontSize: 24, lineHeight: 28 },
  closePlaceholder: { width: 44 }, topTitle: { color: theme.colors.cocoa, fontFamily: theme.fonts.bodyBold, fontSize: 16 },
  amount: { color: theme.colors.cocoa, fontFamily: theme.fonts.display, fontSize: 56, lineHeight: 68, textAlign: 'center', marginTop: 8, marginBottom: 8 },
  titleInput: { minHeight: 52, borderRadius: theme.radius.row, paddingHorizontal: 16, color: theme.colors.cocoa, backgroundColor: theme.colors.card, fontFamily: theme.fonts.body, fontSize: 15 },
  categoryScroll: { flexGrow: 0, marginTop: 12 }, categories: { gap: 8, paddingVertical: 2 },
  category: { minHeight: 40, borderRadius: theme.radius.round, paddingHorizontal: 14, justifyContent: 'center', borderWidth: 2, borderColor: 'transparent' }, categorySelected: { borderColor: theme.colors.cocoa }, categoryText: { color: theme.colors.cocoa, fontFamily: theme.fonts.bodyBold, fontSize: 12 },
  keypad: { flex: 1, gap: 8, paddingVertical: 12 }, keyRow: { flex: 1, flexDirection: 'row', gap: 10 }, keyWrap: { flex: 1 }, key: { flex: 1, minHeight: 56, borderRadius: theme.radius.row, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.card }, keyText: { color: theme.colors.cocoa, fontFamily: theme.fonts.display, fontSize: 25 },
  save: { minHeight: 54, borderRadius: theme.radius.round, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.gold }, saveDisabled: { opacity: 0.5 }, saveText: { color: theme.colors.cocoa, fontFamily: theme.fonts.bodyBold, fontSize: 16 },
});
