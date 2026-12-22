import { StyleSheet, Text, View } from 'react-native';
import { theme } from '@/theme';
export default function GroupsScreen() { return <View style={styles.screen}><Text style={styles.title}>Groups</Text></View>; }
const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: theme.colors.bg, alignItems: 'center', justifyContent: 'center' }, title: { color: theme.colors.cocoa, fontFamily: theme.fonts.displaySoft, fontSize: 32 } });
