import React from 'react';
import { View } from 'react-native';
import Svg, { Rect, G, Text as SvgText } from 'react-native-svg';
import { useWindowDimensions } from 'react-native';

interface BarChartProps {
  data: number[];
  labels?: string[];
  color?: string;
  height?: number;
}

export function BarChart({ data, labels = [], color = '#0284C7', height = 200 }: BarChartProps) {
  const { width } = useWindowDimensions();
  const padding = 40;
  const chartWidth = width - padding * 2;
  const barWidth = chartWidth / data.length - 10;
  const maxValue = Math.max(...data, 1);

  return (
    <View className="py-2">
      <Svg height={height} width={width}>
        <G x={padding} y={0}>
          {data.map((value, index) => {
            const barHeight = (value / maxValue) * (height - padding);
            const x = index * (barWidth + 10);
            const y = height - barHeight - 20;

            return (
              <G key={index}>
                <Rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  fill={color}
                  rx={4}
                />
                {labels[index] && (
                  <SvgText
                    x={x + barWidth / 2}
                    y={height - 5}
                    fontSize="10"
                    fill="#64748B"
                    textAnchor="middle"
                  >
                    {labels[index]}
                  </SvgText>
                )}
                <SvgText
                  x={x + barWidth / 2}
                  y={y - 5}
                  fontSize="10"
                  fill="#0284C7"
                  textAnchor="middle"
                >
                  {value}
                </SvgText>
              </G>
            );
          })}
        </G>
      </Svg>
    </View>
  );
}
