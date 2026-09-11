import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { useTheme } from '@/theme/ThemeProvider';

function pointsToPath(values: number[], width: number, height: number) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  return values
    .map((value, index) => {
      const x = (index / Math.max(1, values.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      return `${index === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

export function Sparkline({ values, height = 90 }: { values: number[]; height?: number }) {
  const { colors } = useTheme();
  const width = 320;
  const path = pointsToPath(values, width, height - 16);
  const lastX = width;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  const lastY = height - 16 - ((values[values.length - 1] - min) / range) * (height - 16);

  return (
    <View style={{ width: '100%', overflow: 'hidden' }}>
      <Svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        <Defs>
          <LinearGradient id="line" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={colors.mintStrong} stopOpacity={0.7} />
            <Stop offset="1" stopColor={colors.primary} stopOpacity={1} />
          </LinearGradient>
        </Defs>
        <Path d={path} fill="none" stroke="url(#line)" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        <Circle cx={lastX} cy={lastY} r={5} fill={colors.primary} />
      </Svg>
    </View>
  );
}
