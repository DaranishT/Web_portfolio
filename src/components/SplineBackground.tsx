import React from 'react';
import Spline from '@splinetool/react-spline';

export default function SplineBackground() {
  return (
    <div className="absolute inset-0 z-0 w-full h-full">
      {/* PASTE YOUR SPLINE URL BELOW 
         Example: scene="https://prod.spline.design/YOUR_SCENE_ID/scene.splinecode"
      */}
      <Spline scene="https://prod.spline.design/4SQx3tWtxxp0n2Kb/scene.splinecode" />
      
      {/* Dark Overlay to make text readable over the 3D scene */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />
    </div>
  );
}