import { useEffect } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import Svg, { Circle, Rect, Text as SvgText } from 'react-native-svg';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSpring } from 'react-native-reanimated';
import { theme } from '@/theme';

// The jar is separate so its simple coin illustration and staggered motion stay together.
export function CoinJar() {
  const coins = Array.from({ length: 9 }, (_, i) => ({ x: [38, 68, 98][i % 3], y: [113, 113, 113, 137, 137, 137, 161, 161, 161][i] }));
  return <View accessible accessibilityLabel="Glass coin jar with nine gold coins" style={styles.wrap}>
    <Svg width={132} height={190} viewBox="0 0 132 190">
      <Rect x="26" y="24" width="80" height="15" rx="7" fill={theme.colors.peach} stroke={theme.colors.cocoa} strokeWidth="4" />
      <Rect x="31" y="34" width="70" height="145" rx="20" fill={theme.colors.white} fillOpacity="0.62" stroke={theme.colors.cocoa} strokeWidth="4" />
      {coins.map((coin, i) => <Coin key={i} x={coin.x} y={coin.y} delay={(8 - i) * 60} />)}
    </Svg>
  </View>;
}
function Coin({ x, y, delay }: { x: number; y: number; delay: number }) {
  const offset = useSharedValue(-190);
  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (active) offset.value = reduce ? 0 : withDelay(delay, withSpring(0, { damping: 11, stiffness: 150, mass: 0.8 }));
    });
    return () => { active = false; };
  }, [delay, offset]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: offset.value }] }));
  return <Animated.View style={[styles.coin, { left: x - 10, top: y - 10 }, style]}>
    <Svg width={23} height={23}><Circle cx="11.5" cy="11.5" r="9" fill={theme.colors.gold} stroke={theme.colors.cocoa} strokeWidth="3" />{delay % 120 === 0 && <SvgText x="11.5" y="15" textAnchor="middle" fontSize="10" fontWeight="bold" fill={theme.colors.cocoa}>₹</SvgText>}</Svg>
  </Animated.View>;
}
const styles = StyleSheet.create({ wrap: { width: 132, height: 190 }, coin: { position: 'absolute', width: 23, height: 23 } });
