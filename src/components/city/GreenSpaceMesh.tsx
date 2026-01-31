import { useMemo } from 'react';
import type { GreenSpace } from '@/types/city';

interface GreenSpaceMeshProps {
  greenSpace: GreenSpace;
  onHover?: (item: { type: string; label: string } | null) => void;
}

export function GreenSpaceMesh({ greenSpace, onHover }: GreenSpaceMeshProps) {
  const trees = useMemo(() => {
    const treePositions: [number, number, number][] = [];
    const treeCount = Math.floor(greenSpace.density * 15 + 5);
    
    for (let i = 0; i < treeCount; i++) {
      const angle = (i / treeCount) * Math.PI * 2 + Math.random() * 0.5;
      const distance = Math.random() * greenSpace.radius * 0.9;
      treePositions.push([
        greenSpace.position[0] + Math.cos(angle) * distance,
        0,
        greenSpace.position[2] + Math.sin(angle) * distance
      ]);
    }
    
    return treePositions;
  }, [greenSpace]);

  return (
    <group>
      {/* Ground patch */}
      <mesh
        position={[greenSpace.position[0], 0.02, greenSpace.position[2]]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover?.({ type: 'green', label: 'Park / Green Space' });
        }}
        onPointerOut={() => onHover?.(null)}
      >
        <circleGeometry args={[greenSpace.radius, 24]} />
        <meshStandardMaterial color="#22c55e" opacity={0.6} transparent />
      </mesh>
      
      {/* Trees */}
      {trees.map((pos, i) => (
        <Tree key={i} position={pos} scale={0.8 + Math.random() * 0.4} />
      ))}
    </group>
  );
}

function Tree({ position, scale }: { position: [number, number, number]; scale: number }) {
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh position={[0, 0.5 * scale, 0]} castShadow>
        <cylinderGeometry args={[0.15 * scale, 0.2 * scale, 1 * scale, 8]} />
        <meshStandardMaterial color="#78350f" />
      </mesh>
      
      {/* Foliage - multiple layers for fuller look */}
      <mesh position={[0, 1.5 * scale, 0]} castShadow>
        <coneGeometry args={[1.2 * scale, 2 * scale, 8]} />
        <meshStandardMaterial color="#15803d" />
      </mesh>
      <mesh position={[0, 2.2 * scale, 0]} castShadow>
        <coneGeometry args={[0.9 * scale, 1.5 * scale, 8]} />
        <meshStandardMaterial color="#16a34a" />
      </mesh>
      <mesh position={[0, 2.8 * scale, 0]} castShadow>
        <coneGeometry args={[0.5 * scale, 1 * scale, 8]} />
        <meshStandardMaterial color="#22c55e" />
      </mesh>
    </group>
  );
}
