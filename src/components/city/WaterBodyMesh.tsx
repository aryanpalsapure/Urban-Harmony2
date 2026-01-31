import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Mesh } from 'three';
import type { WaterBody } from '@/types/city';

interface WaterBodyMeshProps {
  waterBody: WaterBody;
  onHover?: (item: { type: string; label: string } | null) => void;
}

export function WaterBodyMesh({ waterBody, onHover }: WaterBodyMeshProps) {
  const meshRef = useRef<Mesh>(null);
  
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    if (waterBody.points.length > 0) {
      s.moveTo(waterBody.points[0][0], waterBody.points[0][1]);
      for (let i = 1; i < waterBody.points.length; i++) {
        s.lineTo(waterBody.points[i][0], waterBody.points[i][1]);
      }
      s.closePath();
    }
    return s;
  }, [waterBody.points]);

  const geometry = useMemo(() => {
    if (waterBody.type === 'river') {
      // Create a curved path for the river
      const points = waterBody.points.map(p => new THREE.Vector3(p[0], 0, p[1]));
      const curve = new THREE.CatmullRomCurve3(points, false);
      
      // River width shape
      const riverShape = new THREE.Shape();
      riverShape.moveTo(-4, 0);
      riverShape.lineTo(4, 0);
      riverShape.lineTo(4, 0.1);
      riverShape.lineTo(-4, 0.1);
      riverShape.closePath();
      
      return new THREE.ExtrudeGeometry(riverShape, {
        steps: 50,
        bevelEnabled: false,
        extrudePath: curve
      });
    } else {
      return new THREE.ShapeGeometry(shape);
    }
  }, [waterBody, shape]);

  useFrame((state) => {
    if (meshRef.current && meshRef.current.material) {
      const material = meshRef.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0.1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  const label = waterBody.type === 'river' ? 'River' : 'Lake';

  if (waterBody.type === 'river') {
    return (
      <mesh
        ref={meshRef}
        geometry={geometry}
        position={[0, 0.03, 0]}
        receiveShadow
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover?.({ type: 'water', label });
        }}
        onPointerOut={() => onHover?.(null)}
      >
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0ea5e9"
          emissiveIntensity={0.1}
          metalness={0.3}
          roughness={0.2}
          transparent
          opacity={0.85}
        />
      </mesh>
    );
  }

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0.03, 0]}
      receiveShadow
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover?.({ type: 'water', label });
      }}
      onPointerOut={() => onHover?.(null)}
    >
      <meshStandardMaterial
        color="#38bdf8"
        emissive="#0ea5e9"
        emissiveIntensity={0.1}
        metalness={0.3}
        roughness={0.2}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}
