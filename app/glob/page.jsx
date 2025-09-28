"use client" 
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Environment, OrbitControls, Sky, useTexture } from "@react-three/drei";

function RotatingCube() {
  const ref = useRef(null);  
  const texture = useTexture("/map.jpg"); 
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.001;
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1.1, 64, 64]} />
      <meshStandardMaterial color="white" map={texture} />
    </mesh>
  );
}

export default function App() {
  return (
    <div className="w-screen h-screen">
      <Canvas>
        <Sky sunPosition={[100, 10, 13]} />
        <Environment preset="sunset" />
        <directionalLight />
        <RotatingCube />
        <OrbitControls />
      </Canvas>
    </div>
  );
}