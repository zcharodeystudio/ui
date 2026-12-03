import { Text, type TextProps } from 'react-native';

interface IEllipsisTextProps extends TextProps {
  lines?: number;
}

export function EllipsisText({ lines = 1, style, ...rest }: IEllipsisTextProps) {
  return <Text {...rest} style={[{ flexShrink: 1 }, style]} numberOfLines={lines} ellipsizeMode="tail" />;
}
