
import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

const IconMesh = ({ position, color }: { position: [number, number, number]; color: string }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} />
      </mesh>
    </Float>
  );
};

const FloatingIcons = () => {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#bf00ff" />
        
        <IconMesh position={[-2, 1, 0]} color="#00f5ff" />
        <IconMesh position={[2, -1, 0]} color="#bf00ff" />
        <IconMesh position={[0, 2, -1]} color="#ff0080" />
        <IconMesh position={[-1, -2, 1]} color="#00ff80" />
      </Canvas>
    </div>
  );
};

export default FloatingIcons;
