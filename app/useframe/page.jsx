"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Scene() {
  const ref = useRef();
const refTorus = useRef();
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.01;
      refTorus.current.rotation.x += 0.01;
    }
  });

  return (
    <>
      <OrbitControls />
      <directionalLight
        intensity={1.5}
        position={[1, 2, 3]}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <ambientLight intensity={0.5  } />
      
      <mesh ref={ref} castShadow scale={1.5} position-y={1.5}>
        <boxGeometry />
        <meshStandardMaterial color="orange" />
      </mesh>
      <mesh  ref={refTorus}  castShadow position-y={1} position-x={3 }>
        <torusGeometry />
        <meshStandardMaterial color="purple" />
      </mesh>
      <mesh receiveShadow scale={20} rotation-x={-Math.PI * 0.5}>
        <planeGeometry />
        <meshStandardMaterial color="yellow" />
      </mesh>
    </>
  );
}

export default function Page() {
  return (
    <Canvas shadows camera={{ position: [5, 5, 5], fov: 60 }}
    style={{ width: "100vw", height: "100vh" }}
    >
      <Scene />
    </Canvas>
  );
}
