"use client";

import { Player } from "@remotion/player";
import type { NextPage } from "next";
import React from "react";
import { LooftaPayVideo } from "../remotion/LooftaLogo/LooftaPayVideo";
import { Spacing } from "../components/Spacing";

const container: React.CSSProperties = {
  maxWidth: 1280,
  margin: "auto",
  marginBottom: 20,
};

const outer: React.CSSProperties = {
  borderRadius: "var(--geist-border-radius)",
  overflow: "hidden",
  boxShadow: "0 0 200px rgba(0, 0, 0, 0.15)",
  marginBottom: 40,
  marginTop: 60,
};

const player: React.CSSProperties = {
  width: "100%",
};

const Home: NextPage = () => {
  return (
    <div>
      <div style={container}>
        <div className="cinematics" style={outer}>
          <Player
            component={LooftaPayVideo}
            durationInFrames={470}
            fps={30}
            compositionHeight={720}
            compositionWidth={1280}
            style={player}
            controls
            autoPlay
            loop
          />
        </div>
        <Spacing></Spacing>
        <Spacing></Spacing>
        <Spacing></Spacing>
        <Spacing></Spacing>
      </div>
    </div>
  );
};

export default Home;
