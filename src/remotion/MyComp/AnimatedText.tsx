import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface AnimatedTextProps {
  text: string;
  color?: string;
  fontSize?: number;
  fontWeight?: number;
  useGradient?: boolean;
  delayFrames?: number; // Delay before animation starts
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  color,
  fontSize = 80,
  fontWeight = 600,
  useGradient = false,
  delayFrames = 20, // Wait for transition to complete
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Grow animation - scale from 0 to 1
  const progress = spring({
    fps,
    frame: Math.max(0, frame - delayFrames), // Start after delay
    config: {
      damping: 200,
      stiffness: 200,
    },
    durationInFrames: 50,
  });

  const scale = interpolate(progress, [0, 1], [0, 1]);
  const opacity = interpolate(progress, [0, 0.1, 1], [0, 0, 1]);

  const textStyle: React.CSSProperties = useMemo(() => {
    const baseStyle: React.CSSProperties = {
      fontFamily: "'Clash Display', sans-serif",
      fontSize,
      fontWeight,
      textAlign: "center" as const,
      transform: `scale(${scale})`,
      opacity,
      whiteSpace: "nowrap" as const,
      transformOrigin: "center",
    };

    if (useGradient) {
      return {
        ...baseStyle,
        background: "linear-gradient(to right, #EAB308, #FF0F00)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      };
    }

    return {
      ...baseStyle,
      color: color || "#FFFFFF",
    };
  }, [fontSize, fontWeight, color, scale, opacity, useGradient]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={textStyle}>{text}</div>
    </AbsoluteFill>
  );
};
