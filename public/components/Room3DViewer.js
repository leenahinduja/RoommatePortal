import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, useGLTF } from '@react-three/drei';
import './Room3DViewer.css';

// Room model component
function RoomModel({ modelPath }) {
  // Try to load the model
  const { scene } = useGLTF(modelPath);
  
  return <primitive object={scene} scale={1} position={[0, 0, 0]} />;
}

const Room3DViewer = ({ customModelUrl = null }) => {
  // If a custom model URL is provided, use it, otherwise use the default Sketchfab embed
  if (customModelUrl) {
    return (
      <div className="room-3d-container">
        <Canvas shadows camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
          <Suspense fallback={null}>
            <RoomModel modelPath={customModelUrl} />
            <Environment preset="apartment" />
          </Suspense>
          <OrbitControls enableZoom={true} enablePan={true} />
        </Canvas>
      </div>
    );
  }
  
  // Default Sketchfab embed
  return (
    <div className="room-3d-container">
      <div className="sketchfab-wrapper"> 
        <iframe 
          title="Nordic living room with Vray lighting" 
          frameBorder="0" 
          allowFullScreen 
          mozallowfullscreen="true" 
          webkitallowfullscreen="true" 
          allow="autoplay; fullscreen; xr-spatial-tracking" 
          xr-spatial-tracking 
          execution-while-out-of-viewport 
          execution-while-not-rendered 
          web-share 
          src="https://sketchfab.com/models/b9f6dc4ace8f4edc8e136cb5ec33cc97/embed"
        >
        </iframe>
      </div>
    </div>
  );
};

export default Room3DViewer;