import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, G, Text as SvgText } from 'react-native-svg';
import { useWindowDimensions } from 'react-native';

interface LineChartProps {
  data: number[];
  labels?: string[];
  color?: string;
  height?: number;
}

export function LineChart({ data, labels = [], color = '#10B981', height = 200 }: LineChartProps) {
  const { width } = useWindowDimensions();
  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  const maxValue = Math.max(...data, 1);
  const stepX = chartWidth / (data.length - 1 || 1);

  const points = data.map((value, index) => {
    const x = padding + index * stepX;
    const y = padding + chartHeight - (value / maxValue) * chartHeight;
    return `${x},${y}`;
  }).join(' ');

  return (
    <View className="py-2">
      <Svg height={height} width={width}>
        <G>
          {/* Line */}
          {data.length > 1 && (
            <Line
              x1={padding}
              y1={padding + chartHeight - (data[0] / maxValue) * chartHeight}
              x2={padding + (data.length - 1) * stepX}
              y2={padding + chartHeight - (data[data.length - 1] / maxValue) * chartHeight}
              stroke={color}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Dots */}
          {data.map((value, index) => {
            const x = padding + index * stepX;
            const y = padding + chartHeight - (value / maxValue) * chartHeight;
            return (
              <G key={index}>
                <Circle cx={x} cy={y} r="5" fill={color} />
                {labels[index] && (
                  <SvgText
                    x={x}
                    y={height - 5}
                    fontSize="10"
                    fill="#64748B"
                    textAnchor="middle"
                  >
                    {labels[index]}
                  </SvgText>
                )}
                <SvgText
                  x={x}
                  y={y - 10}
                  fontSize="10"
                  fill={color}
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
