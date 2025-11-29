import React from 'react';
import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";

const spin = keyframes`
  to { transform: rotateY(360deg); }
`;

const TreeWrapper = styled.div`
  position: relative;
  height: 50vmin;
  width: 25vmin;
  transform-style: preserve-3d;
  animation: ${spin} 2s infinite linear;
`;

const Star = styled.div`
  position: absolute;
  top: -2vmin;
  left: 50%;
  transform: translateX(-50%);
  font-size: 3vmin;
  color: gold;
  text-shadow: 0 0 10px gold;
  z-index: 10;
`;

const Light = styled.div`
  position: absolute;
  height: 1vmin;
  left: 50%;
  width: 1vmin;
  border-radius: 50%;
  background-color: white;
  box-shadow: 0 0 5px white;
  bottom: calc(var(--y) * 0.98%);
  transform: translate(-50%, 50%) 
             rotateY(calc(var(--rotate) * 1deg)) 
             translateZ(calc((100 - var(--y)) * 0.15vmin)); 
  
  &:nth-child(even) {
    background-color: #ff3333;
    box-shadow: 0 0 5px #ff3333;
  }
`;

interface ChristmasTreeProps {
  count?: number;
}

export const ChristmasTree: React.FC<ChristmasTreeProps> = ({ count = 50 }) => {
  const lights = Array.from({ length: count }).map((_, i) => {
    const y = (i / count) * 100;
    const rotate = y * 15;
    return { id: i, y, rotate };
  });

  return (
    <TreeWrapper>
      <Star>★</Star>
      {lights.map((light) => (
        <Light
          key={light.id}
          style={{
              '--y': light.y,
              '--rotate': light.rotate,
            } as React.CSSProperties
          }
        />
      ))}
    </TreeWrapper>
  );
};

export default ChristmasTree;