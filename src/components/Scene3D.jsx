import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Line } from '@react-three/drei';
import * as THREE from 'three';

// Utility function for smooth lerping (linear interpolation)
const lerp = (start, end, factor) => {
  return start + (end - start) * factor;
};

// Utility to lerp colors smoothly
const lerpColor = (color1, color2, factor) => {
  const c1 = new THREE.Color(color1);
  const c2 = new THREE.Color(color2);
  return c1.lerp(c2, factor);
};

// Refined Low-Poly Leaf - NOW WITH ANIMATION SUPPORT
function Leaf({ position, rotation, scale, healthColor, targetWiltRotation = 0, moistureValue = 50 }) {
  const groupRef = useRef();
  const materialRef = useRef();
  
  // Current animated rotation (for wilting)
  const currentRotation = useRef({ x: rotation[0], y: rotation[1], z: rotation[2] });
  const currentColor = useRef(new THREE.Color(healthColor));
  
  // Smooth animation loop
  useFrame(() => {
    if (groupRef.current && materialRef.current) {
      // Calculate target rotation based on moisture
      const wiltFactor = moistureValue < 30 ? (30 - moistureValue) / 30 : 0; // 0-1 range
      const targetX = rotation[0] + (targetWiltRotation * wiltFactor);
      
      // Smooth lerp to target rotation (wilting)
      currentRotation.current.x = lerp(currentRotation.current.x, targetX, 0.05);
      groupRef.current.rotation.x = currentRotation.current.x;
      
      // Calculate target color based on moisture
      let targetColor;
      if (moistureValue < 30) {
        // Dry: yellowish, desaturated green
        targetColor = new THREE.Color('#9ca86a');
      } else if (moistureValue > 70) {
        // Overwatered: darker, richer green
        targetColor = new THREE.Color(healthColor).multiplyScalar(0.85);
      } else {
        // Optimal: vibrant green
        targetColor = new THREE.Color(healthColor);
      }
      
      // Smooth lerp to target color
      currentColor.current.lerp(targetColor, 0.03);
      materialRef.current.color.copy(currentColor.current);
    }
  });
  
  // Create a smooth, rounded elongated leaf shape matching the reference
  const leafShape = useMemo(() => {
    const shape = new THREE.Shape();
    
    // Smooth elongated oval with rounded tip - matching reference image
    shape.moveTo(0, 0.6); // Top rounded tip
    shape.bezierCurveTo(0.2, 0.5, 0.35, 0.3, 0.35, 0); // Right upper curve
    shape.bezierCurveTo(0.35, -0.3, 0.2, -0.5, 0, -0.6); // Right lower curve
    shape.bezierCurveTo(-0.2, -0.5, -0.35, -0.3, -0.35, 0); // Left lower curve
    shape.bezierCurveTo(-0.35, 0.3, -0.2, 0.5, 0, 0.6); // Left upper curve (back to top)
    
    return shape;
  }, []);

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* Main leaf body - smooth, flat with subtle depth */}
      <mesh castShadow>
        <extrudeGeometry 
          args={[
            leafShape, 
            { 
              depth: 0.04, 
              bevelEnabled: true,
              bevelThickness: 0.01,
              bevelSize: 0.01,
              bevelSegments: 2
            }
          ]} 
        />
        <meshStandardMaterial 
          ref={materialRef}
          color={healthColor}
          roughness={0.5}
          metalness={0.0}
          side={THREE.DoubleSide}
          flatShading={true}
        />
      </mesh>
      
      {/* Central vein - prominent and visible */}
      <mesh position={[0, 0, 0.045]}>
        <boxGeometry args={[0.025, 1.15, 0.01]} />
        <meshStandardMaterial 
          color="#15803d"
          flatShading={true}
        />
      </mesh>
    </group>
  );
}

// Low-poly grass blade component
function GrassBlade({ position, rotation }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2 + position[0] * 10) * 0.08;
    }
  });

  return (
    <mesh ref={meshRef} position={position} rotation={rotation} castShadow>
      <coneGeometry args={[0.03, 0.35, 3]} />
      <meshStandardMaterial 
        color="#3a5a40" 
        flatShading={true}
      />
    </mesh>
  );
}

// Improved Low-poly Cloud - More organic and fluffy appearance
function Cloud({ position, scale }) {
  return (
    <group position={position} scale={scale}>
      {/* Main cloud body - larger central sphere */}
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[1.2, 10, 10]} />
        <meshStandardMaterial color="#FFFFFF" flatShading={true} />
      </mesh>
      {/* Right puff - larger */}
      <mesh position={[1, 0.15, 0.1]} castShadow>
        <sphereGeometry args={[0.95, 10, 10]} />
        <meshStandardMaterial color="#FFFFFF" flatShading={true} />
      </mesh>
      {/* Left puff - larger */}
      <mesh position={[-0.9, 0.1, -0.1]} castShadow>
        <sphereGeometry args={[1, 10, 10]} />
        <meshStandardMaterial color="#FFFFFF" flatShading={true} />
      </mesh>
      {/* Top puff - creates fluffy top */}
      <mesh position={[0.1, 0.6, 0]} castShadow>
        <sphereGeometry args={[0.75, 10, 10]} />
        <meshStandardMaterial color="#FFFFFF" flatShading={true} />
      </mesh>
      {/* Right-top puff - adds organic shape */}
      <mesh position={[0.7, 0.45, 0.05]} castShadow>
        <sphereGeometry args={[0.65, 10, 10]} />
        <meshStandardMaterial color="#FFFFFF" flatShading={true} />
      </mesh>
      {/* Left-back puff - adds depth */}
      <mesh position={[-0.5, 0.3, -0.3]} castShadow>
        <sphereGeometry args={[0.7, 10, 10]} />
        <meshStandardMaterial color="#FFFFFF" flatShading={true} />
      </mesh>
    </group>
  );
}

// Clean infinite ground plane - smooth and stylized
function Ground() {
  return (
    <group>
      {/* Main ground plane - smooth, clean, no spiky grass */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -2.5, 0]} 
        receiveShadow
      >
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial 
          color="#4a7c59"
          roughness={0.9}
          flatShading={true}
        />
      </mesh>
    </group>
  );
}

// Connected Data Arrow with tech styling
function DataArrow({ startPos, endPos, label, value, color, direction = "right" }) {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.3 + 0.7;
      groupRef.current.children[1].material.emissiveIntensity = pulse;
    }
  });

  // Calculate connection line points
  const linePoints = [
    new THREE.Vector3(startPos[0], startPos[1], startPos[2]),
    new THREE.Vector3(endPos[0], endPos[1], endPos[2])
  ];

  // Calculate label position (slightly beyond end point)
  const labelOffset = direction === "right" ? 0.3 : -0.3;
  const labelPos = [endPos[0] + labelOffset, endPos[1], endPos[2]];

  return (
    <group ref={groupRef}>
      {/* Connection line */}
      <Line
        points={linePoints}
        color={color}
        lineWidth={3}
        transparent
        opacity={0.8}
      />
      
      {/* Connection point at plant */}
      <mesh position={startPos}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial 
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Arrow end point */}
      <mesh position={endPos}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial 
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          metalness={0.8}
        />
      </mesh>

      {/* Arrow pointer */}
      <mesh 
        position={[endPos[0] + (direction === "right" ? 0.1 : -0.1), endPos[1], endPos[2]]}
        rotation={[0, 0, direction === "right" ? -Math.PI / 2 : Math.PI / 2]}
      >
        <coneGeometry args={[0.08, 0.15, 8]} />
        <meshStandardMaterial 
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Data label */}
      <Html position={labelPos} center>
        <div style={{
          background: `linear-gradient(135deg, ${color}40, ${color}20)`,
          border: `2px solid ${color}`,
          borderRadius: '10px',
          padding: '10px 16px',
          color: '#fff',
          fontSize: '13px',
          fontWeight: 'bold',
          whiteSpace: 'nowrap',
          backdropFilter: 'blur(10px)',
          boxShadow: `0 6px 20px ${color}60`,
          minWidth: '80px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '9px', opacity: 0.9, marginBottom: '4px', letterSpacing: '1px' }}>
            {label}
          </div>
          <div style={{ fontSize: '18px', fontWeight: '800' }}>{value}</div>
        </div>
      </Html>

      {/* Glowing effect */}
      <pointLight position={endPos} color={color} intensity={0.6} distance={1.5} />
    </group>
  );
}

// RESTRUCTURED Plant Model - Natural branching with existing good leaves
function PlantModel({ sensorData }) {
  const soilRef = useRef();
  const currentSoilColor = useRef(new THREE.Color("#2d1f1a"));
  const currentRoughness = useRef(1);
  
  // Get moisture value with fallback
  const moistureValue = sensorData?.moisture || 50;
  
  // Animate soil properties based on moisture
  useFrame(() => {
    if (soilRef.current) {
      // Determine target soil appearance based on moisture
      let targetColor, targetRoughness;
      
      if (moistureValue < 30) {
        // Dry soil: lighter, cracked appearance
        targetColor = new THREE.Color("#4a3c2f");
        targetRoughness = 1.0;
      } else if (moistureValue > 70) {
        // Wet soil: darker, shiny, waterlogged
        targetColor = new THREE.Color("#1a1410");
        targetRoughness = 0.15;
      } else {
        // Optimal soil: rich brown, matte
        targetColor = new THREE.Color("#2d1f1a");
        targetRoughness = 0.85;
      }
      
      // Smooth lerp transitions
      currentSoilColor.current.lerp(targetColor, 0.03);
      currentRoughness.current = lerp(currentRoughness.current, targetRoughness, 0.03);
      
      soilRef.current.material.color.copy(currentSoilColor.current);
      soilRef.current.material.roughness = currentRoughness.current;
    }
  });
  
  // Target wilt rotation (how much leaves droop when dry)
  const targetWiltRotation = 0.5; // ~28 degrees droop
  
  // Calculate plant health color - varied greens for leaf diversity
  const getHealthColor = (variant = 0) => {
    if (!sensorData) return variant === 0 ? '#22c55e' : variant === 1 ? '#4ade80' : '#16a34a';
    const moisture = sensorData.moisture || 50;
    if (moisture < 20) return variant === 0 ? '#86efac' : variant === 1 ? '#90EE90' : '#6ee7b7';
    if (moisture < 40) return variant === 0 ? '#4ade80' : variant === 1 ? '#5eead4' : '#34d399';
    if (moisture < 70) return variant === 0 ? '#22c55e' : variant === 1 ? '#10b981' : '#059669';
    return variant === 0 ? '#16a34a' : variant === 1 ? '#047857' : '#065f46';
  };

  // Pre-calculate all leaf colors
  const darkGreen = getHealthColor(2);
  const mediumGreen = getHealthColor(0);
  const lightGreen = getHealthColor(1);

  return (
    <group>
      {/* Stylized Terracotta Pot - Sitting on ground */}
      <mesh position={[0, -1.95, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.85, 0.65, 1.1, 12]} />
        <meshStandardMaterial 
          color="#cd6f54"
          roughness={0.75}
          metalness={0.0}
          flatShading={true}
        />
      </mesh>
      
      {/* Pot rim band */}
      <mesh position={[0, -1.4, 0]} castShadow>
        <cylinderGeometry args={[0.88, 0.86, 0.08, 12]} />
        <meshStandardMaterial 
          color="#b85a41"
          roughness={0.8}
          flatShading={true}
        />
      </mesh>

      {/* Dark soil surface */}
      <mesh 
        ref={soilRef}
        position={[0, -1.46, 0]} 
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <circleGeometry args={[0.8, 20]} />
        <meshStandardMaterial 
          color="#2d1f1a"
          roughness={1}
          flatShading={true}
        />
      </mesh>

      {/* CENTRAL STEM - Teal/Green, clearly visible */}
      <mesh position={[0, -0.2, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.075, 2.5, 8]} />
        <meshStandardMaterial 
          color="#0d9488"
          roughness={0.6}
          flatShading={true}
        />
      </mesh>

      {/* LEAVES - Clearly attached at base to stem, branching outward naturally */}
      <group>
        {/* Bottom tier - 2 leaves branching from lower stem */}
        <Leaf 
          position={[-0.32, -0.5, -0.5]} 
          rotation={[0.5, -0.8, -1.1]} 
          scale={[1.15, 1.15, 1]} 
          healthColor={darkGreen}
          targetWiltRotation={targetWiltRotation}
          moistureValue={moistureValue}
        />
        <Leaf 
          position={[0.5, -0.45, -0.5]} 
          rotation={[0.5, 0.8, 1.1]} 
          scale={[1.15, 1.15, 1]} 
          healthColor={mediumGreen}
          targetWiltRotation={targetWiltRotation}
          moistureValue={moistureValue}
        />

        {/* Lower-middle tier - 2 leaves */}
        <Leaf 
          position={[0.5, -0.1, 0.5]} 
          rotation={[0.4, -0.6, -1]} 
          scale={[1.2, 1.2, 1]} 
          healthColor={lightGreen}
          targetWiltRotation={targetWiltRotation}
          moistureValue={moistureValue}
        />
        <Leaf 
          position={[-0.5, -0.05, 0.5]} 
          rotation={[0.4, 0.6, 1]} 
          scale={[1.2, 1.2, 1]} 
          healthColor={mediumGreen}
          targetWiltRotation={targetWiltRotation}
          moistureValue={moistureValue}
        />

        {/* Middle tier - 3 leaves for fullness */}
        <Leaf 
          position={[0.75, 0.3, 0.2]} 
          rotation={[-1, -0.2, 1.35]} 
          scale={[1.25, 1.25, 1]} 
          healthColor={darkGreen}
          targetWiltRotation={targetWiltRotation}
          moistureValue={moistureValue}
        />
        <Leaf 
          position={[-0.35, 0.35, -0.7]} 
          rotation={[-1.5, 0.2, 0.5]} 
          scale={[1.25, 1.25, 1]} 
          healthColor={lightGreen}
          targetWiltRotation={targetWiltRotation}
          moistureValue={moistureValue}
        />
        <Leaf 
          position={[-0.6, 0.4, 0.4]} 
          rotation={[-1.4, 0.5, -1.2]} 
          scale={[1.2, 1.2, 1]} 
          healthColor={mediumGreen}
          targetWiltRotation={targetWiltRotation}
          moistureValue={moistureValue}
        />

        {/* Upper tier - 2 leaves */}
        <Leaf 
          position={[0.65, 0.9, 0.1]} 
          rotation={[-1, -0.5, 1.5]} 
          scale={[1.15, 1.15, 1]} 
          healthColor={lightGreen}
          targetWiltRotation={targetWiltRotation}
          moistureValue={moistureValue}
        />
        <Leaf 
          position={[-0.5, 1, 0.5]} 
          rotation={[-1, 0.8, 2]} 
          scale={[1.15, 1.15, 1]} 
          healthColor={darkGreen}
          targetWiltRotation={targetWiltRotation}
          moistureValue={moistureValue}
        />

        {/* Top crown - 1 leaf */}
        <Leaf 
          position={[0, 1.6, -0.35]} 
          rotation={[-0.5, 0, 0]} 
          scale={[1.1, 1.1, 1]} 
          healthColor={mediumGreen}
          targetWiltRotation={targetWiltRotation}
          moistureValue={moistureValue}
        />
      </group>

      {/* Connected Data Arrows pointing to plant parts */}
      {sensorData && (
        <>
          {/* Temperature - connected to upper right leaf */}
          <DataArrow 
            startPos={[0.07, 0.75, 0]}
            endPos={[2.3, 0.8, 0.5]}
            label="TEMP"
            value={`${Number(sensorData.temperature || 0).toFixed(1)}°C`}
            color="#ef4444"
            direction="right"
          />

          {/* Humidity - connected to middle left leaf */}
          <DataArrow 
            startPos={[-0.09, 0.3, 0.05]}
            endPos={[-2.2, 0.35, 0.5]}
            label="HUMIDITY"
            value={`${Number(sensorData.humidity || 0).toFixed(1)}%`}
            color="#3b82f6"
            direction="left"
          />

          {/* Light - connected to top crown */}
          <DataArrow 
            startPos={[0, 1, 0]}
            endPos={[0.5, 2.1, 1.5]}
            label="LIGHT"
            value={`${Number(sensorData.light || 0).toFixed(1)}%`}
            color="#f59e0b"
            direction="right"
          />

          {/* Moisture - connected to soil */}
          <DataArrow 
            startPos={[0, -1.46, 0.6]}
            endPos={[0.5, -1.7, 2.3]}
            label="MOISTURE"
            value={`${Number(sensorData.moisture || 0).toFixed(1)}%`}
            color="#8b5cf6"
            direction="right"
          />
        </>
      )}

      {/* Ambient glow based on plant health */}
      {sensorData && (
        <pointLight 
          position={[0, 0.25, 0]} 
          color={mediumGreen} 
          intensity={0.4} 
          distance={4} 
        />
      )}
    </group>
  );
}

export default function Scene3D({ sensorData }) {
  return (
    <div style={{ 
      width: '100%', 
      height: '600px', 
      borderRadius: '20px', 
      overflow: 'hidden', 
      boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
      background: 'linear-gradient(180deg, #5eb3e8 0%, #87CEEB 40%, #a8d5f0 70%, #b8dff5 100%)'
    }}>
      <Canvas 
        camera={{ position: [3.5, 1.5, 6], fov: 50 }}
        shadows
        gl={{ antialias: true }}
      >
        {/* Smooth gradient sky background */}
        <color attach="background" args={['#87CEEB']} />
        
        {/* ===== SKYBOX ELEMENTS (HIGHEST PRIORITY) ===== */}
        
        {/* Bright Yellow Sun - Moved down, fully visible */}
        <mesh position={[16, 10, -25]}>
          <circleGeometry args={[3, 32]} />
          <meshBasicMaterial color="#FFD700" />
        </mesh>
        {/* Sun outer glow */}
        <mesh position={[16, 10, -25.1]}>
          <circleGeometry args={[3.8, 32]} />
          <meshBasicMaterial color="#FFE44D" transparent opacity={0.4} />
        </mesh>
        {/* Sun soft glow */}
        <mesh position={[16, 10, -25.2]}>
          <circleGeometry args={[5, 32]} />
          <meshBasicMaterial color="#FFF4AA" transparent opacity={0.2} />
        </mesh>

        {/* Stylized Low-Poly White Clouds - Better distributed across sky */}
        <Cloud position={[-18, 8, -24]} scale={1.5} />
        <Cloud position={[10, 9, -22]} scale={1.2} />
        <Cloud position={[-8, 9.5, -26]} scale={1.0} />
        <Cloud position={[18, 8.5, -28]} scale={1.3} />
        
        {/* Lighting - warm sun light from sun position (16, 10, -25) */}
        <ambientLight intensity={0.65} />
        <directionalLight 
          position={[16, 10, -25]} 
          intensity={1.3} 
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-far={50}
          shadow-camera-left={-12}
          shadow-camera-right={12}
          shadow-camera-top={12}
          shadow-camera-bottom={-12}
          color="#FFF8DC"
        />
        <directionalLight 
          position={[-8, 10, -5]} 
          intensity={0.3} 
          color="#B0E0E6" 
        />
        <hemisphereLight 
          args={['#87CEEB', '#4a7c59', 0.5]} 
        />

        {/* 3D Plant Model - Restructured with natural branching */}
        <PlantModel sensorData={sensorData} />

        {/* Infinite Ground - No vignette, proper distant fade via fog */}
        <Ground />

        {/* Distance fog for infinite ground illusion - fades to sky */}
        <fog attach="fog" args={['#a8d5f0', 18, 45]} />

        {/* Controls - NO AUTO-ROTATION */}
        <OrbitControls 
          enableZoom={true} 
          enablePan={false}
          minDistance={4}
          maxDistance={12}
          autoRotate={false}
          target={[0, 0, 0]}
          maxPolarAngle={Math.PI / 2.1}
          minPolarAngle={Math.PI / 6}
        />
      </Canvas>
    </div>
  );
}
