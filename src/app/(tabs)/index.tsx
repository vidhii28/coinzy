import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BudgetBar } from '@/components/BudgetBar';
import { CoinJar } from '@/components/CoinJar';
import { ExpenseRow } from '@/components/ExpenseRow';
import { QuickAddChips } from '@/components/QuickAddChips';
import { SpentToday } from '@/components/SpentToday';
import { quickAdds } from '@/data/categories';
import { useExpenses } from '@/store/ExpenseContext';
import { formatRupees } from '@/utils/format';
import { theme } from '@/theme';

// Home reads live in-memory values from the shared expense store.
export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { todayTotal, todayExpenses, monthTotal, monthBudget, remaining, streakDays } = useExpenses();
  const coinCount = Math.max(1, Math.min(13, Math.round(monthTotal / monthBudget * 13)));
  const monthName = new Date().toLocaleString('en-IN', { month: 'long' });
  return <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingTop: insets.top + 8, paddingBottom: 110 + insets.bottom }]}>
    <View style={styles.header}><Text style={styles.wordmark}>coinzy</Text><View style={styles.streak}><Text style={styles.streakText}>✦ {streakDays} day streak</Text></View></View>
    <SpentToday totalMinor={todayTotal} count={todayExpenses.length} />
    <View style={styles.jarCard}><CoinJar coinCount={coinCount} /><View style={styles.jarCopy}><Text style={styles.jarLabel}>{monthName} jar</Text><Text style={styles.jarAmount}>{formatRupees(monthTotal)}</Text><Text style={styles.jarSub}>of your {formatRupees(monthBudget)} budget</Text><BudgetBar spent={monthTotal} budget={monthBudget} /><Text style={styles.left}>{formatRupees(remaining)} left. Nice pace.</Text></View></View>
    <QuickAddChips items={quickAdds} />
    <Text style={styles.heading}>Today</Text>
    <View style={styles.expenses}>{todayExpenses.length ? todayExpenses.map((expense) => <ExpenseRow key={expense.id} title={expense.title} subtitle={expense.note ?? expense.category} amountMinor={expense.amountMinor} />) : <Text style={styles.empty}>No spends yet today. Your jar is ready for its first coin!</Text>}</View>
  </ScrollView>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.bg }, content: { paddingHorizontal: 20, gap: 20 },
  header: { height: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, wordmark: { color: theme.colors.cocoa, fontFamily: theme.fonts.display, fontSize: 28 },
  streak: { backgroundColor: theme.colors.mint, borderRadius: theme.radius.round, paddingHorizontal: 13, paddingVertical: 7 }, streakText: { color: theme.colors.cocoa, fontFamily: theme.fonts.body, fontSize: 13 },
  jarCard: { minHeight: 210, backgroundColor: theme.colors.card, borderRadius: theme.radius.card, paddingHorizontal: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' }, jarCopy: { flex: 1, paddingLeft: 4 }, jarLabel: { color: theme.colors.muted, fontFamily: theme.fonts.body, fontSize: 13 }, jarAmount: { color: theme.colors.cocoa, fontFamily: theme.fonts.display, fontSize: 30, lineHeight: 36 }, jarSub: { color: theme.colors.muted, fontFamily: theme.fonts.bodyBold, fontSize: 11 }, left: { color: theme.colors.cocoa, fontFamily: theme.fonts.body, fontSize: 11 },
  heading: { color: theme.colors.cocoa, fontFamily: theme.fonts.displaySoft, fontSize: 24, marginBottom: -10 }, expenses: { gap: 10 }, empty: { color: theme.colors.muted, backgroundColor: theme.colors.card, borderRadius: theme.radius.row, padding: 18, fontFamily: theme.fonts.body, fontSize: 14 },
});
