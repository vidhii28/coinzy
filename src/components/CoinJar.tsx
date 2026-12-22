import { useEffect } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import {
  createAnimatedComponent,
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { theme } from '@/theme';

const AnimatedG = createAnimatedComponent(G);

// The jar is drawn in layers; each coin is its own animated SVG group.
export function CoinJar({ coinCount }: { coinCount: number }) {
  const middleCount = Math.floor(coinCount / 3) + 1;
  const outsideCoins = Math.max(0, coinCount - middleCount);
  const leftCount = Math.ceil(outsideCoins / 2);
  const rightCount = outsideCoins - leftCount;
  return (
    <View accessible accessibilityLabel="Glass coin jar with stacked gold coins" style={styles.wrap}>
      <Svg width={132} height={158} viewBox="0 0 200 240">
        <Path d="M56 44 H144 C170 52 178 70 178 96 V206 C178 224 166 232 148 232 H52 C34 232 22 224 22 206 V96 C22 70 30 52 56 44 Z" fill={theme.colors.white} fillOpacity={0.6} stroke={theme.colors.cocoa} strokeWidth={4} strokeLinejoin="round" />
        <Rect x={52} y={28} width={96} height={18} rx={6} fill={theme.colors.white} fillOpacity={0.85} stroke={theme.colors.cocoa} strokeWidth={4} />
        <Rect x={44} y={6} width={112} height={26} rx={9} fill={theme.colors.peach} stroke={theme.colors.cocoa} strokeWidth={4} />
        {[62, 80, 98, 116, 134].map((x) => <Path key={x} d={`M${x} 14 V24`} stroke={theme.colors.cocoa} strokeOpacity={0.35} strokeWidth={3} strokeLinecap="round" />)}

        <CoinStack cx={58} count={leftCount} stackIndex={0} />
        <CoinStack cx={142} count={rightCount} stackIndex={2} />
        <CoinStack cx={100} count={middleCount} stackIndex={1} />

        <AnimatedCoin cx={118} cy={158} r={16} labelSize={15} bob={false} />
        <AnimatedCoin cx={94} cy={92} r={15} labelSize={14} bob />
        <Path d="M94 58 V70 M82 62 V72 M106 62 V72" stroke={theme.colors.cocoa} strokeWidth={3} strokeLinecap="round" />
        <Path d="M38 96 V150" stroke={theme.colors.white} strokeWidth={7} strokeLinecap="round" />
        <Path d="M38 164 V172" stroke={theme.colors.white} strokeWidth={7} strokeLinecap="round" />
      </Svg>
    </View>
  );
}

// A stack is a row of coins with the top coin marked by a small inset ring.
function CoinStack({ cx, count, stackIndex }: { cx: number; count: number; stackIndex: number }) {
  return <G>{Array.from({ length: count }, (_, k) => <Coin key={k} cx={cx} cy={218 - 8 * k} top={k === count - 1} delay={(k * 3 + stackIndex) * 60} />)}</G>;
}

function Coin({ cx, cy, top, delay }: { cx: number; cy: number; top: boolean; delay: number }) {
  const drop = useSharedValue(-120);
  const opacity = useSharedValue(0);
  useEffect(() => {
    let current = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (!current) return;
      if (reduce) { drop.value = 0; opacity.value = 1; }
      else {
        drop.value = withDelay(delay, withSpring(0, { damping: 12, stiffness: 150 }));
        opacity.value = withDelay(delay, withTiming(1, { duration: 180 }));
      }
    });
    return () => { current = false; };
  }, [delay, drop, opacity]);
  const animatedProps = useAnimatedProps(() => ({ transform: `translate(0 ${drop.value})`, opacity: opacity.value }));
  return <AnimatedG animatedProps={animatedProps}>
    <Rect x={cx - 21} y={cy} width={42} height={7} fill={theme.colors.darkGold} stroke={theme.colors.cocoa} strokeWidth={2.5} />
    <Ellipse cx={cx} cy={cy} rx={21} ry={7} fill={theme.colors.gold} stroke={theme.colors.cocoa} strokeWidth={2.5} />
    {top && <Ellipse cx={cx} cy={cy} rx={13} ry={4} fill="none" stroke={theme.colors.darkGold} strokeWidth={2} />}
  </AnimatedG>;
}

function AnimatedCoin({ cx, cy, r, labelSize, bob }: { cx: number; cy: number; r: number; labelSize: number; bob: boolean }) {
  const y = useSharedValue(0);
  const opacity = useSharedValue(0);
  useEffect(() => {
    let current = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (!current) return;
      opacity.value = 1;
      if (bob && !reduce) y.value = withRepeat(withSequence(withTiming(-6, { duration: 600 }), withTiming(0, { duration: 600 })), -1, true);
    });
    return () => { current = false; };
  }, [bob, opacity, y]);
  const animatedProps = useAnimatedProps(() => ({ transform: `translate(0 ${y.value})`, opacity: opacity.value }));
  return <AnimatedG animatedProps={animatedProps}>
    <Circle cx={cx} cy={cy} r={r} fill={theme.colors.gold} stroke={theme.colors.cocoa} strokeWidth={3} />
    <Circle cx={cx} cy={cy} r={10} fill="none" stroke={theme.colors.darkGold} strokeWidth={2} />
    <SvgText x={cx} y={cy + labelSize * 0.34} textAnchor="middle" fontFamily={theme.fonts.display} fontSize={labelSize} fill={theme.colors.cocoa}>₹</SvgText>
  </AnimatedG>;
}

const styles = StyleSheet.create({ wrap: { width: 132, height: 158 } });
