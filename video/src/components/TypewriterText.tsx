import React from "react";
import { useCurrentFrame } from "remotion";

interface TypewriterTextProps {
  text: string;
  startFrame: number;
  framesPerChar?: number;
  style?: React.CSSProperties;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  startFrame,
  framesPerChar = 2,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);
  const charsVisible = Math.min(text.length, Math.floor(elapsed / framesPerChar));

  return (
    <span style={style}>
      {text.slice(0, charsVisible)}
      {charsVisible < text.length && (
        <span style={{ opacity: frame % 30 < 15 ? 1 : 0 }}>|</span>
      )}
    </span>
  );
};
