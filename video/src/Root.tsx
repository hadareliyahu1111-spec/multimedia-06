import React from "react";
import { Composition } from "remotion";
import { NeuralSyncAd } from "./Composition";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="NeuralSyncAd"
        component={NeuralSyncAd}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
