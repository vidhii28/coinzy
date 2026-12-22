import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BudgetBar } from '@/components/BudgetBar';
import { CoinJar } from '@/components/CoinJar';
import { ExpenseRow } from '@/components/ExpenseRow';
import { QuickAddChips } from '@/components/QuickAddChips';
import { SpentToday } from '@/components/SpentToday';
import { sampleData } from '@/data/sampleData';
import { formatRupees } from '@/utils/format';
import { theme } from '@/theme';

// Home simply assembles small components with values from the sample data file.
export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const todayTotal = sampleData.todayExpenses.reduce((sum, item) => sum + item.amount, 0);
  const remaining = sampleData.monthlyBudget - sampleData.monthlySpent;
  return <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingTop: insets.top + 8, paddingBottom: 110 + insets.bottom }]}>
    <View style={styles.header}><Text style={styles.wordmark}>coinzy</Text><View style={styles.streak}><Text style={styles.streakText}>✦ {sampleData.streakDays} day streak</Text></View></View>
    <SpentToday total={todayTotal} count={sampleData.todayExpenses.length} />
    <View style={styles.jarCard}><CoinJar /><View style={styles.jarCopy}><Text style={styles.jarLabel}>December jar</Text><Text style={styles.jarAmount}>{formatRupees(sampleData.monthlySpent)}</Text><Text style={styles.jarSub}>of your {formatRupees(sampleData.monthlyBudget)} budget</Text><BudgetBar spent={sampleData.monthlySpent} budget={sampleData.monthlyBudget} /><Text style={styles.left}>{formatRupees(remaining)} left. Nice pace.</Text></View></View>
    <QuickAddChips items={sampleData.quickAdds} />
    <Text style={styles.heading}>Today</Text>
    <View style={styles.expenses}>{sampleData.todayExpenses.map((expense) => <ExpenseRow key={expense.title} {...expense} />)}</View>
  </ScrollView>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.bg }, content: { paddingHorizontal: 20, gap: 20 },
  header: { height: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, wordmark: { color: theme.colors.cocoa, fontFamily: theme.fonts.display, fontSize: 28 },
  streak: { backgroundColor: theme.colors.mint, borderRadius: theme.radius.round, paddingHorizontal: 13, paddingVertical: 7 }, streakText: { color: theme.colors.cocoa, fontFamily: theme.fonts.body, fontSize: 13 },
  jarCard: { minHeight: 210, backgroundColor: theme.colors.card, borderRadius: theme.radius.card, paddingHorizontal: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' }, jarCopy: { flex: 1, paddingLeft: 4 }, jarLabel: { color: theme.colors.muted, fontFamily: theme.fonts.body, fontSize: 13 }, jarAmount: { color: theme.colors.cocoa, fontFamily: theme.fonts.display, fontSize: 30, lineHeight: 36 }, jarSub: { color: theme.colors.muted, fontFamily: theme.fonts.bodyBold, fontSize: 11 }, left: { color: theme.colors.cocoa, fontFamily: theme.fonts.body, fontSize: 11 },
  heading: { color: theme.colors.cocoa, fontFamily: theme.fonts.displaySoft, fontSize: 24, marginBottom: -10 }, expenses: { gap: 10 },
});
