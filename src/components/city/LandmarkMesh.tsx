import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import type { Mesh } from 'three';
import type { Landmark } from '@/types/city';

interface LandmarkMeshProps {
  landmark: Landmark;
  isSelected: boolean;
  onHover?: (item: { type: string; label: string } | null) => void;
  onSelect?: (item: { type: string; id: string; label: string } | null) => void;
}

const LANDMARK_CONFIG = {
  hospital: { color: '#ef4444', emoji: '🏥', height: 4 },
  school: { color: '#f59e0b', emoji: '🏫', height: 3 },
  transit: { color: '#8b5cf6', emoji: '🚇', height: 2 },
  power: { color: '#22c55e', emoji: '⚡', height: 5 },
  park: { color: '#10b981', emoji: '🌳', height: 1 },
};

export function LandmarkMesh({ landmark, isSelected, onHover, onSelect }: LandmarkMeshProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const config = LANDMARK_CONFIG[landmark.type];
  
  useFrame((state) => {
    if (meshRef.current) {
      // Floating animation
      meshRef.current.position.y = config.height / 2 + Math.sin(state.clock.elapsedTime * 2 + landmark.id.length) * 0.15;
      
      // Gentle rotation for selected
      if (isSelected) {
        meshRef.current.rotation.y += 0.01;
      }
    }
  });

  return (
    <group position={[landmark.position[0], 0, landmark.position[2]]}>
      {/* Base platform */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <cylinderGeometry args={[2, 2.5, 0.2, 16]} />
        <meshStandardMaterial color={config.color} opacity={0.3} transparent />
      </mesh>
      
      {/* Main building */}
      <mesh
        ref={meshRef}
        position={[0, config.height / 2, 0]}
        castShadow
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHover?.({ type: landmark.type, label: landmark.label });
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover?.(null);
          document.body.style.cursor = 'default';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect?.({ type: landmark.type, id: landmark.id, label: landmark.label });
        }}
      >
        {landmark.type === 'transit' ? (
          <octahedronGeometry args={[1.5]} />
        ) : landmark.type === 'power' ? (
          <cylinderGeometry args={[0.5, 1.5, config.height, 6]} />
        ) : (
          <boxGeometry args={[2.5, config.height, 2.5]} />
        )}
        <meshStandardMaterial
          color={config.color}
          emissive={config.color}
          emissiveIntensity={hovered || isSelected ? 0.4 : 0.1}
          metalness={0.2}
          roughness={0.5}
        />
      </mesh>
      
      {/* Floating label */}
      {(hovered || isSelected) && (
        <Html
          position={[0, config.height + 2, 0]}
          center
          distanceFactor={50}
        >
          <div className="glass-panel px-3 py-1.5 rounded-lg whitespace-nowrap pointer-events-none">
            <span className="text-lg mr-1">{config.emoji}</span>
            <span className="text-sm font-medium">{landmark.label}</span>
          </div>
        </Html>
      )}
      
      {/* Pulsing ring effect */}
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.5, 3, 32]} />
        <meshBasicMaterial 
          color={config.color} 
          transparent 
          opacity={0.3 + (hovered ? 0.3 : 0)} 
        />
      </mesh>
    </group>
  );
}
