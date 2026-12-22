import { useEffect, useState } from 'react';
import { AccessibilityInfo, StyleSheet, Text, View } from 'react-native';
import { theme } from '@/theme';
import { formatRupees } from '@/utils/format';
// This header owns the short count-up so Home only needs to pass the total.
export function SpentToday({ totalMinor, count }: { totalMinor: number; count: number }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let active = true;
    let frame = 0;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (reduce) { if (active) setValue(totalMinor); return; }
      const start = Date.now();
      const tick = () => { const progress = Math.min(1, (Date.now() - start) / 600); setValue(Math.round(totalMinor * progress)); if (progress < 1) frame = requestAnimationFrame(tick); };
      frame = requestAnimationFrame(tick);
    });
    return () => { active = false; cancelAnimationFrame(frame); };
  }, [totalMinor]);
  return <View style={styles.row}><View><Text style={styles.label}>Spent today</Text><Text style={styles.total}>{formatRupees(value)}</Text></View><Text style={styles.count}>{count} spends</Text></View>;
}
const styles = StyleSheet.create({ row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }, label: { color: theme.colors.muted, fontFamily: theme.fonts.bodyBold, fontSize: 14 }, total: { color: theme.colors.cocoa, fontFamily: theme.fonts.display, fontSize: 46, lineHeight: 54 }, count: { color: theme.colors.muted, fontFamily: theme.fonts.bodyBold, fontSize: 13, marginBottom: 10 } });
