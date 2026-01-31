import { useState } from 'react';
import type { Zone } from '@/types/city';

interface ZonePlaneProps {
  zone: Zone;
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

const ZONE_LABELS = {
  residential: 'Residential Zone',
  commercial: 'Commercial District',
  industrial: 'Industrial Area',
  green: 'Green Space',
  water: 'Water Body',
  transit: 'Transit Hub',
};

export function ZonePlane({ zone, isSelected, onHover, onSelect }: ZonePlaneProps) {
  const [hovered, setHovered] = useState(false);
  
  const color = ZONE_COLORS[zone.type];
  const label = `${ZONE_LABELS[zone.type]} - ${zone.density && zone.density > 0.7 ? 'High' : zone.density && zone.density > 0.4 ? 'Medium' : 'Low'} Density`;

  return (
    <mesh
      position={[zone.position[0], 0.01, zone.position[2]]}
      rotation={[-Math.PI / 2, 0, zone.rotation || 0]}
      receiveShadow
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover?.({ type: zone.type, label });
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        onHover?.(null);
        document.body.style.cursor = 'default';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.({ type: zone.type, id: zone.id, label });
      }}
    >
      <circleGeometry args={[zone.size[0] / 2, 12]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={hovered || isSelected ? 0.5 : 0.25}
        emissive={color}
        emissiveIntensity={isSelected ? 0.3 : 0}
      />
    </mesh>
  );
}
