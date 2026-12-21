import { StyleSheet, View } from 'react-native';
import { theme } from '@/theme';
// Keeps the budget ratio visual consistent and easy to reuse.
export function BudgetBar({ spent, budget }: { spent: number; budget: number }) {
  return <View accessibilityRole="progressbar" accessibilityLabel={`${Math.round((spent / budget) * 100)} percent of monthly budget used`} style={styles.track}><View style={[styles.fill, { width: `${Math.min(100, (spent / budget) * 100)}%` }]} /></View>;
}
const styles = StyleSheet.create({ track: { height: 10, borderRadius: 8, backgroundColor: theme.colors.bg, overflow: 'hidden', marginVertical: 10 }, fill: { height: '100%', borderRadius: 8, backgroundColor: theme.colors.gold } });
