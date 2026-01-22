import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface CheckmarkSparkProps {
  startFrame?: number;
  durationInFrames?: number;
}

// Colors
const ORANGE = "#FF4A26";
const WHITE = "#FFFFFF";


// Generate small star positions around the checkmark
const generateStarPositions = () => {
  const stars: Array<{
    x: number;
    y: number;
    delay: number;
    size: number;
  }> = [];

  // Create 12-15 small stars in a circular pattern
  const starCount = 14;
  for (let i = 0; i < starCount; i++) {
    const angle = (i / starCount) * Math.PI * 2 + Math.random() * 0.3;
    const distance = 65 + Math.random() * 25; // Vary distance slightly
    const x = 100 + Math.cos(angle) * distance;
    const y = 100 + Math.sin(angle) * distance;
    
    stars.push({
      x,
      y,
      delay: i * 0.5, // Faster stagger
      size: 6 + Math.random() * 4, // Small stars: 6-10px
    });
  }

  return stars;
};

export const CheckmarkSpark: React.FC<CheckmarkSparkProps> = ({
  startFrame = 0,
  durationInFrames = 45,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const relativeFrame = frame - startFrame;

  const starPositions = useMemo(() => generateStarPositions(), []);

  // Circle morphs into checkmark circle - faster and snappier
  const circleMorph = spring({
    fps,
    frame: relativeFrame,
    config: {
      damping: 50,
      stiffness: 300,
    },
    durationInFrames: 12,
  });

  // Checkmark appears from morphing - start right after circle starts, faster
  const checkmarkMorph = spring({
    fps,
    frame: Math.max(0, relativeFrame - 5),
    config: {
      damping: 50,
      stiffness: 400,
    },
    durationInFrames: 10,
  });



  const sparkOpacity = interpolate(
    relativeFrame,
    [30, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Circle morphs from small to full size
  const circleRadius = interpolate(
    circleMorph,
    [0, 1],
    [10, 50],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Checkmark path - simple checkmark inside circle
  const checkmarkBasePath = "M 75 100 L 90 115 L 125 75";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: WHITE,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <svg
        width="300"
        height="300"
        viewBox="0 0 200 200"
        style={{
          transform: `scale(${interpolate(circleMorph, [0, 1], [0.5, 1])})`,
          transformOrigin: "center",
          shapeRendering: "geometricPrecision",
          textRendering: "geometricPrecision",
        }}
      >
        {/* Central circle that morphs */}
        <circle
          cx="100"
          cy="100"
          r={circleRadius}
          fill={ORANGE}
          opacity={circleMorph}
          style={{
            transition: "r 0.3s",
          }}
        />

        {/* Checkmark - simple and always visible once circle appears */}
        <path
          d={checkmarkBasePath}
          stroke={WHITE}
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity={interpolate(
            checkmarkMorph,
            [0, 0.5, 1],
            [0, 1, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          )}
          style={{
            filter: "drop-shadow(0 0 5px rgba(0,0,0,0.6))",
            shapeRendering: "geometricPrecision",
          }}
        />

        {/* Small star icons around checkmark */}
        {starPositions.map((star, i) => {
          const starProgress = spring({
            fps,
            frame: Math.max(0, relativeFrame - 10 - star.delay),
            config: {
              damping: 40,
              stiffness: 350,
            },
            durationInFrames: 8,
          });

          const scale = interpolate(
            starProgress,
            [0, 1],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          const opacity = interpolate(
            starProgress,
            [0, 0.5, 1],
            [0, 1, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          // Star SVG path (5-pointed star centered at star.x, star.y)
          const starSize = star.size;
          const outerRadius = starSize / 2;
          const innerRadius = outerRadius * 0.4;
          const points = 5;
          
          const starPathParts: string[] = [];
          for (let j = 0; j < points * 2; j++) {
            const radius = j % 2 === 0 ? outerRadius : innerRadius;
            const angle = (j * Math.PI) / points - Math.PI / 2;
            const px = star.x + radius * Math.cos(angle);
            const py = star.y + radius * Math.sin(angle);
            starPathParts.push(j === 0 ? `M ${px} ${py}` : `L ${px} ${py}`);
          }
          starPathParts.push("Z");
          const starPath = starPathParts.join(" ");

          return (
            <g
              key={i}
              transform={`translate(${star.x}, ${star.y}) scale(${scale}) translate(${-star.x}, ${-star.y})`}
              opacity={opacity * sparkOpacity}
            >
              <path
                d={starPath}
                fill={ORANGE}
                stroke={ORANGE}
                strokeWidth={0.5}
                style={{
                  shapeRendering: "geometricPrecision",
                }}
              />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
