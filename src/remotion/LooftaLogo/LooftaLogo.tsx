import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface LooftaLogoProps {
  startFrame?: number;
  durationInFrames?: number;
}

export const LooftaLogo: React.FC<LooftaLogoProps> = ({
  startFrame = 0,
  durationInFrames = 60,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Start animation after transition completes
  const progress = spring({
    fps,
    frame: Math.max(0, frame - 30), // Wait for transition
    config: {
      damping: 200,
      stiffness: 200,
    },
    durationInFrames: 50,
  });

  const scale = interpolate(progress, [0, 1], [0.5, 1]);
  const opacity = interpolate(progress, [0, 0.5, 1], [0, 0, 1]);

  const container: React.CSSProperties = useMemo(() => {
    return {
      justifyContent: "center",
      alignItems: "center",
      transform: `scale(${scale})`,
      opacity,
      position: "relative",
    };
  }, [scale, opacity]);

  const payBadgeStyle: React.CSSProperties = useMemo(() => {
    return {
      position: "absolute",
      top: "-20px",
      right: "-30px",
      fontSize: "28px",
      fontWeight: 600,
      fontFamily: "'Clash Display', sans-serif",
      background: "linear-gradient(to right, #EAB308, #FF0F00)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      padding: "2px 6px",
    };
  }, []);

  return (
    <AbsoluteFill style={container}>
      <div style={{ position: "relative", display: "inline-block" }}>
        <Img
          src={staticFile("loofta.svg")}
          alt="Loofta Pay"
          style={{
            width: 358,
            height: 100,
            objectFit: "contain",
          }}
        />
        <span style={payBadgeStyle}>pay</span>
      </div>
    </AbsoluteFill>
  );
};
