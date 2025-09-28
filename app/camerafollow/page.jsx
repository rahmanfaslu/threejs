"use client";
import React, { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
 
function Player() {
  const ref = useRef();
 
  const [keys, setKeys] = useState({});

  useEffect(() => {
    const downHandler = (e) => setKeys((keys) => ({ ...keys, [e.key.toLowerCase()]: true }));
    const upHandler = (e) => setKeys((keys) => ({ ...keys, [e.key.toLowerCase()]: false }));

    window.addEventListener("keydown", downHandler);
    window.addEventListener("keyup", upHandler);

    return () => {
      window.removeEventListener("keydown", downHandler);
      window.removeEventListener("keyup", upHandler);
    };
  }, []);
 
  useFrame((state, delta) => {
    if (!ref.current) return;

    const speed = 3; 
    if (keys["w"]) ref.current.position.z -= speed * delta; 
    if (keys["s"]) ref.current.position.z += speed * delta; 
    if (keys["a"]) ref.current.position.x -= speed * delta; 
    if (keys["d"]) ref.current.position.x += speed * delta;  
  });

  return (
    <mesh ref={ref} position={[0, 0.5, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}
 
function Scene() {
  return (
    <>
      <OrbitControls />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 3]} intensity={1} castShadow />
 
      <Player />
 
      <mesh rotation-x={-Math.PI * 0.5} scale={20} receiveShadow>
        <planeGeometry />
        <meshStandardMaterial color="lightgreen" />
      </mesh>
    </>
  );
}

export default function Page() {
  return (
    <Canvas shadows camera={{ position: [5, 5, 5], fov: 50 }} 
    style={{ width: "100vw", height: "100vh" }}>
      <Scene />
    </Canvas>
  );
}