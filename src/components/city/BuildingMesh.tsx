import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh } from 'three';
import type { Building } from '@/types/city';

interface BuildingMeshProps {
  building: Building;
  isSelected: boolean;
  onHover?: (item: { type: string; label: string } | null) => void;
  onSelect?: (item: { type: string; id: string; label: string } | null) => void;
}

const ZONE_COLORS = {
  residential: '#4a90d9',
  commercial: '#e59545',
  industrial: '#8b5cf6',
  green: '#22c55e',
  water: '#38bdf8',
  transit: '#ec4899',
};

export function BuildingMesh({ building, isSelected, onHover, onSelect }: BuildingMeshProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      // Subtle floating animation for selected buildings
      if (isSelected) {
        meshRef.current.position.y = building.position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      }
    }
  });
  
  const color = ZONE_COLORS[building.type] || '#888888';
  const label = `${building.type.charAt(0).toUpperCase() + building.type.slice(1)} Building`;
  
  return (
    <mesh
      ref={meshRef}
      position={building.position}
      castShadow
      receiveShadow
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover?.({ type: building.type, label });
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        onHover?.(null);
        document.body.style.cursor = 'default';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.({ type: building.type, id: building.id, label });
      }}
    >
      <boxGeometry args={building.size} />
      <meshStandardMaterial
        color={color}
        emissive={hovered || isSelected ? color : '#000000'}
        emissiveIntensity={hovered ? 0.3 : isSelected ? 0.5 : 0}
        metalness={0.1}
        roughness={0.7}
      />
      
      {/* Window details */}
      {building.height > 2 && (
        <mesh position={[0, 0, building.size[2] / 2 + 0.01]}>
          <planeGeometry args={[building.size[0] * 0.8, building.size[1] * 0.8]} />
          <meshStandardMaterial color="#1e293b" opacity={0.3} transparent />
        </mesh>
      )}
    </mesh>
  );
}
