import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { LooftaLogo } from "./LooftaLogo";
import { AnimatedText } from "./AnimatedText";
import { CheckmarkSpark } from "./CheckmarkSpark";

// Colors
const ORANGE = "#FF4A26";
const WHITE = "#FFFFFF";

export const LooftaPayVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: WHITE }}>
      <TransitionSeries>
        {/* White background section: PAY and Anyone */}
        <TransitionSeries.Sequence durationInFrames={100}>
          <AbsoluteFill
            style={{
              backgroundColor: WHITE,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {/* PAY */}
            <Sequence from={0} durationInFrames={45}>
              <AnimatedText
                text="PAY"
                fontSize={100}
                fontWeight={700}
                useGradient={true}
                delayFrames={0}
              />
            </Sequence>
            {/* Anyone - appears after PAY */}
            <Sequence from={40} durationInFrames={50}>
              <AnimatedText
                text="anyone"
                color={ORANGE}
                fontSize={100}
                fontWeight={700}
                delayFrames={0}
              />
            </Sequence>
          </AbsoluteFill>
        </TransitionSeries.Sequence>

        {/* Transition from white to orange */}
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        {/* Orange background section: from any chain and with any token */}
        <TransitionSeries.Sequence durationInFrames={100}>
          <AbsoluteFill
            style={{
              backgroundColor: ORANGE,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {/* from any chain */}
            <Sequence from={0} durationInFrames={45}>
              <AnimatedText
                text="from any chain"
                color={WHITE}
                fontSize={90}
                fontWeight={700}
                delayFrames={10}
              />
            </Sequence>
            {/* with any token - appears after from any chain */}
            <Sequence from={45} durationInFrames={50}>
              <AnimatedText
                text="with any token"
                color={WHITE}
                fontSize={90}
                fontWeight={700}
                delayFrames={0}
              />
            </Sequence>
          </AbsoluteFill>
        </TransitionSeries.Sequence>

        {/* Up-to-down transition for checkmark animation */}
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-top" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        {/* Checkmark with Spark Animation before logo */}
        <TransitionSeries.Sequence durationInFrames={60}>
          <CheckmarkSpark startFrame={0} durationInFrames={60} />
        </TransitionSeries.Sequence>

        {/* Transition from checkmark to logo */}
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        {/* Logo reveal - white background */}
        <TransitionSeries.Sequence durationInFrames={100}>
          <AbsoluteFill
            style={{
              backgroundColor: WHITE,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <LooftaLogo startFrame={0} durationInFrames={100} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
