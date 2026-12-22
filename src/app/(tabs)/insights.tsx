import { StyleSheet, Text, View } from 'react-native';
import { theme } from '@/theme';
export default function InsightsScreen() { return <View style={styles.screen}><Text style={styles.title}>Insights</Text></View>; }
const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: theme.colors.bg, alignItems: 'center', justifyContent: 'center' }, title: { color: theme.colors.cocoa, fontFamily: theme.fonts.displaySoft, fontSize: 32 } });
