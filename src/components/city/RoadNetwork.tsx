import { useMemo } from 'react';
import * as THREE from 'three';
import type { Road } from '@/types/city';

interface RoadNetworkProps {
  roads: Road[];
}

const ROAD_COLORS = {
  arterial: '#374151',
  secondary: '#6b7280',
  local: '#9ca3af',
};

export function RoadNetwork({ roads }: RoadNetworkProps) {
  const roadMeshes = useMemo(() => {
    return roads.map(road => {
      const points = road.points.map(p => new THREE.Vector3(p[0], 0.05, p[1]));
      const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.5);
      
      // Create road shape
      const shape = new THREE.Shape();
      const halfWidth = road.width / 2;
      shape.moveTo(-halfWidth, 0);
      shape.lineTo(halfWidth, 0);
      shape.lineTo(halfWidth, 0.1);
      shape.lineTo(-halfWidth, 0.1);
      shape.closePath();
      
      const extrudeSettings = {
        steps: Math.max(20, road.points.length * 4),
        bevelEnabled: false,
        extrudePath: curve,
      };
      
      const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      
      return { road, geometry };
    });
  }, [roads]);

  return (
    <group>
      {roadMeshes.map(({ road, geometry }) => (
        <mesh key={road.id} geometry={geometry} receiveShadow>
          <meshStandardMaterial
            color={ROAD_COLORS[road.type]}
            roughness={0.9}
            metalness={0}
          />
        </mesh>
      ))}
      
      {/* Road markings for arterial roads */}
      {roads.filter(r => r.type === 'arterial').map(road => (
        <RoadMarkings key={`marking-${road.id}`} road={road} />
      ))}
    </group>
  );
}

function RoadMarkings({ road }: { road: Road }) {
  const markings = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const spacing = 3;
    let distance = 0;
    
    for (let i = 0; i < road.points.length - 1; i++) {
      const [x1, z1] = road.points[i];
      const [x2, z2] = road.points[i + 1];
      const segmentLength = Math.sqrt((x2 - x1) ** 2 + (z2 - z1) ** 2);
      
      while (distance < segmentLength) {
        const t = distance / segmentLength;
        const x = x1 + (x2 - x1) * t;
        const z = z1 + (z2 - z1) * t;
        points.push(new THREE.Vector3(x, 0.12, z));
        distance += spacing;
      }
      distance -= segmentLength;
    }
    
    return points;
  }, [road.points]);

  return (
    <group>
      {markings.map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.3, 0.02, 1]} />
          <meshStandardMaterial color="#fbbf24" />
        </mesh>
      ))}
    </group>
  );
}
