import { StyleSheet, Text, View } from 'react-native';
import { formatRupees } from '@/utils/format';
import { theme } from '@/theme';
// One expense card takes its content as props, keeping the Home screen compact.
export function ExpenseRow({ title, subtitle, amountMinor }: { title: string; subtitle: string; amountMinor: number }) {
  return <View style={styles.row}><View style={styles.copy}><Text style={styles.title}>{title}</Text><Text style={styles.subtitle}>{subtitle}</Text></View><Text style={styles.amount}>−{formatRupees(amountMinor)}</Text></View>;
}
const styles = StyleSheet.create({ row: { minHeight: 68, borderRadius: theme.radius.row, backgroundColor: theme.colors.card, paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, copy: { flex: 1, paddingRight: 8 }, title: { color: theme.colors.cocoa, fontFamily: theme.fonts.body, fontSize: 14 }, subtitle: { color: theme.colors.muted, fontFamily: theme.fonts.bodyBold, fontSize: 12, marginTop: 2 }, amount: { color: theme.colors.cocoa, fontFamily: theme.fonts.display, fontSize: 18 } });
