"use client";
import React, { useRef, useEffect } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import gsap from "gsap"; 
import {
  OrbitControls,
  Sky,
  useGLTF,
  Environment,
} from "@react-three/drei";
import * as THREE from "three";

function House() {
  const wallTexture = useLoader(THREE.TextureLoader, "/color.jpg");
  const doorTexture = useLoader(THREE.TextureLoader, "/color.jpg");

  wallTexture.colorSpace = THREE.SRGBColorSpace;
  doorTexture.colorSpace = THREE.SRGBColorSpace;

  return (
    <group position={[3, 0, 0]}> 
      <mesh position={[0, 1.25, 0]}>
        <boxGeometry args={[4, 2.5, 4]} />
        <meshStandardMaterial map={wallTexture} />
      </mesh>
 
      <mesh position={[0, 3.5, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[4, 2, 4]} />
        <meshStandardMaterial color="#aa5555" />
      </mesh>
 
      <mesh position={[0, 1, 2.01]}>
        <planeGeometry args={[2, 2]} />
        <meshStandardMaterial map={doorTexture} />
      </mesh>
    </group>
  );
}

function Ground() {
  const grassTexture = useLoader(THREE.TextureLoader, "/grass.jpg");
  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(10, 10);

  const roadTexture = useLoader(THREE.TextureLoader, "/road.jpeg");

  return (
    <> 
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial map={grassTexture} />
      </mesh>
 
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 7]}>
        <planeGeometry args={[20, 4]} />
        <meshStandardMaterial map={roadTexture} />
      </mesh>
    </>
  );
}

function Tree() {
  return (
    <group position={[-4, 0, 1]}>
      <mesh>
        <boxGeometry args={[0.2, 3, 0.2]} />
        <meshStandardMaterial color="brown" />
      </mesh>
      <mesh position={[0, 2, 0]}>
        <coneGeometry args={[2, 1, 5]} />
        <meshStandardMaterial color="green" />
      </mesh>
      <mesh position={[0, 3, 0]}>
        <coneGeometry args={[1.5, 1.3, 5]} />
        <meshStandardMaterial color="green" />
      </mesh>
      <mesh position={[0, 4, 0]}>
        <coneGeometry args={[1, 1.3, 9]} />
        <meshStandardMaterial color="green" />
      </mesh>
    </group>
  );
}
 
function Car() {
  const { scene } = useGLTF("/toyota_supra.glb");
  const carRef = useRef();

  useEffect(() => {
    if (!carRef.current) return;
 
    gsap.to(carRef.current.position, {
      x: 8,
      duration: 5,
      repeat: -1,  
    });
  }, []);

  return (
    <primitive
      ref={carRef}
      object={scene}
      position={[-7, 0, 7]}
      rotation={[0, -Math.PI / 2, 0]}
      scale={0.5}
    />
  );
}

export default function Scene() {
  return (
    <Canvas shadows camera={{ position: [7, 5, 10], fov: 60 }}style={{ width: "100vw", height: "100vh" }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, -2]} intensity={1.5} castShadow />

      <Sky sunPosition={[20, 20, 30]} />
      <Environment preset="sunset" />

      <House />
      <Ground />
      <Tree />
      <Car />

      <OrbitControls enableDamping />
    </Canvas>
  );
}
