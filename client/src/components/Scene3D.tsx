import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import { Mesh, Color } from "three";
import { OrbitControls, Environment, Float, Stars } from "@react-three/drei";

function RotatingShape() {
  const meshRef = useRef<Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(t / 2) * 0.5;
    meshRef.current.rotation.y = Math.sin(t / 2) * 0.5;
    // Glitchy movement
    const glitch = Math.random() > 0.98 ? 0.2 : 0;
    meshRef.current.position.x = Math.sin(t) * 0.2 + (Math.random() - 0.5) * glitch;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.5, 0]} />
        <meshStandardMaterial 
          color="#000000" 
          emissive="#00ff00"
          emissiveIntensity={0.5}
          wireframe 
          roughness={0}
          metalness={1}
        />
      </mesh>
      <mesh scale={[0.8, 0.8, 0.8]}>
        <dodecahedronGeometry args={[2, 0]} />
        <meshStandardMaterial 
          color="#a855f7" 
          wireframe
          transparent
          opacity={0.5}
        />
      </mesh>
    </Float>
  );
}

export function Scene3D() {
  return (
    <div className="absolute inset-0 -z-10 h-screen w-full overflow-hidden">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ff3399" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#00ff00" />
        
        <RotatingShape />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <Environment preset="city" />
        
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
      
      {/* Overlay Gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background pointer-events-none" />
    </div>
  );
}
