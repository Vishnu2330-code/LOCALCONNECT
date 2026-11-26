import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text } from '@react-three/drei';
import * as THREE from 'three';

// Procedural 3D Building
const Building = ({ position, size = [2, 4, 2], color = '#4F35D5', windowColor = '#38BDF8', label }) => {
  return (
    <group position={position}>
      {/* Main Structure */}
      <mesh position={[0, size[1] / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Roof detail */}
      <mesh position={[0, size[1] + 0.1, 0]}>
        <boxGeometry args={[size[0] * 1.05, 0.2, size[2] * 1.05]} />
        <meshStandardMaterial color="#1E1B4B" />
      </mesh>

      {/* Windows grid */}
      <mesh position={[0, size[1] / 2, size[2] / 2 + 0.02]}>
        <planeGeometry args={[size[0] * 0.8, size[1] * 0.8]} />
        <meshStandardMaterial
          color={windowColor}
          emissive={windowColor}
          emissiveIntensity={0.6}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
};

// 3D Cutaway House showcasing Electrician, Plumber & AC
const CutawayHouse = ({ position }) => {
  return (
    <group position={position}>
      {/* Foundation & Floor */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[5, 0.2, 4]} />
        <meshStandardMaterial color="#E2E8F0" />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 1.6, -1.9]}>
        <boxGeometry args={[5, 3, 0.2]} />
        <meshStandardMaterial color="#F8FAFC" />
      </mesh>

      {/* Dividing Wall */}
      <mesh position={[0, 1.6, 0]}>
        <boxGeometry args={[0.2, 3, 4]} />
        <meshStandardMaterial color="#E2E8F0" />
      </mesh>

      {/* Left Room: Electrical & AC Room */}
      <group position={[-1.3, 0, 0]}>
        {/* AC Unit on wall */}
        <mesh position={[0, 2.3, -1.7]}>
          <boxGeometry args={[1.2, 0.4, 0.3]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
        {/* Switchboard */}
        <mesh position={[1.1, 1.5, -1.7]}>
          <boxGeometry args={[0.25, 0.35, 0.05]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.8} />
        </mesh>
        {/* Ceiling Fan */}
        <mesh position={[0, 2.9, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.4]} />
          <meshStandardMaterial color="#64748B" />
        </mesh>
      </group>

      {/* Right Room: Plumbing & Bathroom */}
      <group position={[1.3, 0, 0]}>
        {/* Water pipes */}
        <mesh position={[0.8, 1.2, -1.7]}>
          <cylinderGeometry args={[0.06, 0.06, 2.2]} />
          <meshStandardMaterial color="#14B8A6" metalness={0.7} roughness={0.2} />
        </mesh>
        {/* Wash basin */}
        <mesh position={[0.8, 0.9, -1.4]}>
          <boxGeometry args={[0.8, 0.4, 0.6]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.1} />
        </mesh>
      </group>
    </group>
  );
};

// 3D Garage with Motorcycle
const GarageAndBike = ({ position }) => {
  return (
    <group position={position}>
      {/* Garage Floor */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[4, 0.2, 3.5]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      {/* Back tool rack */}
      <mesh position={[0, 1.2, -1.6]}>
        <boxGeometry args={[3.8, 2, 0.15]} />
        <meshStandardMaterial color="#475569" />
      </mesh>
      {/* Motorcycle base & wheels */}
      <group position={[0, 0.5, 0]}>
        {/* Front Wheel */}
        <mesh position={[-0.9, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.3, 0.08, 16, 32]} />
          <meshStandardMaterial color="#0F172A" />
        </mesh>
        {/* Rear Wheel */}
        <mesh position={[0.9, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.3, 0.08, 16, 32]} />
          <meshStandardMaterial color="#0F172A" />
        </mesh>
        {/* Chassis */}
        <mesh position={[0, 0.2, 0]}>
          <boxGeometry args={[1.5, 0.35, 0.4]} />
          <meshStandardMaterial color="#EF4444" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
};

// Moving Vehicle along road
const AnimatedServiceVan = () => {
  const vanRef = useRef();

  useFrame(({ clock }) => {
    const t = (clock.getElapsedTime() * 2) % 24 - 12;
    if (vanRef.current) {
      vanRef.current.position.x = t;
    }
  });

  return (
    <group ref={vanRef} position={[-8, 0.35, 3.2]}>
      {/* Van Body */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.8, 0.8, 0.9]} />
        <meshStandardMaterial color="#6C4CF1" roughness={0.2} />
      </mesh>
      {/* Windshield */}
      <mesh position={[0.7, 0.5, 0]}>
        <boxGeometry args={[0.3, 0.4, 0.85]} />
        <meshStandardMaterial color="#38BDF8" transparent opacity={0.8} />
      </mesh>
      {/* Wheels */}
      <mesh position={[-0.5, -0.1, 0.45]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.12, 16]} />
        <meshStandardMaterial color="#0F172A" />
      </mesh>
      <mesh position={[0.5, -0.1, 0.45]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.12, 16]} />
        <meshStandardMaterial color="#0F172A" />
      </mesh>
    </group>
  );
};

export const MiniatureCityScene = ({ isNight = false }) => {
  return (
    <div className="w-full h-[520px] lg:h-[620px] rounded-3xl overflow-hidden relative shadow-2xl border border-slate-200/60 bg-gradient-to-b from-sky-100 via-indigo-50/50 to-slate-100">
      <Canvas
        camera={{ position: [9, 11, 14], fov: 42 }}
        shadows
        gl={{ antialias: true, alpha: true }}
      >
        {/* Dynamic Lighting: Day vs Night */}
        <ambientLight intensity={isNight ? 0.35 : 0.9} />
        <directionalLight
          position={[12, 18, 10]}
          intensity={isNight ? 0.5 : 1.6}
          castShadow
          shadow-mapSize={[1024, 1024]}
          color={isNight ? '#818CF8' : '#FFFBEB'}
        />
        <pointLight position={[0, 5, 0]} intensity={isNight ? 2 : 0.8} color="#38BDF8" />

        {/* Road Grid */}
        <mesh position={[0, 0.01, 3.2]} receiveShadow>
          <planeGeometry args={[26, 2.2]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        {/* Road Markings */}
        {[-8, -4, 0, 4, 8].map((x) => (
          <mesh key={x} position={[x, 0.02, 3.2]}>
            <planeGeometry args={[1.5, 0.12]} />
            <meshStandardMaterial color="#F8FAFC" />
          </mesh>
        ))}

        {/* City Ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[30, 26]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.8} />
        </mesh>

        {/* Cutaway House (Electrician, Plumber, AC, Cleaning) */}
        <CutawayHouse position={[-4, 0, -1]} />

        {/* Garage with Motorcycle */}
        <GarageAndBike position={[4.5, 0, -1]} />

        {/* Commercial & Residential City Buildings in Background */}
        <Building position={[-7.5, 0, -6]} size={[2.2, 6.5, 2.2]} color="#4F35D5" windowColor="#38BDF8" />
        <Building position={[-4, 0, -6.5]} size={[2.8, 5, 2.5]} color="#1E293B" windowColor="#F59E0B" />
        <Building position={[0, 0, -7]} size={[3.2, 8, 3]} color="#6C4CF1" windowColor="#38BDF8" />
        <Building position={[4.5, 0, -6.5]} size={[2.5, 5.5, 2.2]} color="#0F172A" windowColor="#14B8A6" />
        <Building position={[8, 0, -5.5]} size={[2.2, 4.5, 2.2]} color="#4338CA" windowColor="#38BDF8" />

        {/* Moving Service Van */}
        <AnimatedServiceVan />

        {/* Gentle Camera Control with constraints */}
        <OrbitControls
          enableZoom={true}
          maxPolarAngle={Math.PI / 2.15}
          minPolarAngle={Math.PI / 4.5}
          minDistance={10}
          maxDistance={22}
          autoRotate={true}
          autoRotateSpeed={0.6}
        />
      </Canvas>

      {/* Floating 3D Interaction Badge */}
      <div className="absolute bottom-4 left-4 z-10 bg-white/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 shadow-sm flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
        Interactive 3D Miniature City • Drag to Rotate
      </div>
    </div>
  );
};

export default MiniatureCityScene;
