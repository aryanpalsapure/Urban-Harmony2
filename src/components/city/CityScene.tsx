import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Grid, PerspectiveCamera } from '@react-three/drei';
import { Suspense, useState, useCallback } from 'react';
import type { CityPlan, Zone, Building, GreenSpace, Landmark, WaterBody, Road } from '@/types/city';
import { BuildingMesh } from './BuildingMesh';
import { RoadNetwork } from './RoadNetwork';
import { GreenSpaceMesh } from './GreenSpaceMesh';
import { WaterBodyMesh } from './WaterBodyMesh';
import { LandmarkMesh } from './LandmarkMesh';
import { ZonePlane } from './ZonePlane';
import { CityGround } from './CityGround';

interface CitySceneProps {
  cityPlan: CityPlan;
  onHover?: (item: { type: string; label: string } | null) => void;
  onSelect?: (item: { type: string; id: string; label: string } | null) => void;
}

export function CityScene({ cityPlan, onHover, onSelect }: CitySceneProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSelect = useCallback((item: { type: string; id: string; label: string } | null) => {
    setSelectedId(item?.id || null);
    onSelect?.(item);
  }, [onSelect]);

  return (
    <div className="w-full h-full relative">
      <Canvas shadows>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[60, 50, 60]} fov={50} />
          
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[50, 80, 50]}
            intensity={1}
            castShadow
            shadow-mapSize={[2048, 2048]}
            shadow-camera-far={200}
            shadow-camera-left={-60}
            shadow-camera-right={60}
            shadow-camera-top={60}
            shadow-camera-bottom={-60}
          />
          <directionalLight position={[-30, 40, -30]} intensity={0.3} />
          
          {/* Environment */}
          <Environment preset="city" />
          <fog attach="fog" args={['#e0e8f0', 80, 180]} />
          
          {/* Ground */}
          <CityGround />
          
          {/* Grid helper */}
          <Grid
            args={[100, 100]}
            position={[0, 0.01, 0]}
            cellSize={5}
            cellThickness={0.5}
            cellColor="#94a3b8"
            sectionSize={20}
            sectionThickness={1}
            sectionColor="#64748b"
            fadeDistance={100}
            fadeStrength={1}
            followCamera={false}
          />
          
          {/* Water bodies */}
          {cityPlan.waterBodies.map(water => (
            <WaterBodyMesh
              key={water.id}
              waterBody={water}
              onHover={onHover}
            />
          ))}
          
          {/* Zones */}
          {cityPlan.zones.map(zone => (
            <ZonePlane
              key={zone.id}
              zone={zone}
              isSelected={selectedId === zone.id}
              onHover={onHover}
              onSelect={handleSelect}
            />
          ))}
          
          {/* Roads */}
          <RoadNetwork roads={cityPlan.roads} />
          
          {/* Green spaces */}
          {cityPlan.greenSpaces.map(green => (
            <GreenSpaceMesh
              key={green.id}
              greenSpace={green}
              onHover={onHover}
            />
          ))}
          
          {/* Buildings */}
          {cityPlan.buildings.map(building => (
            <BuildingMesh
              key={building.id}
              building={building}
              isSelected={selectedId === building.id}
              onHover={onHover}
              onSelect={handleSelect}
            />
          ))}
          
          {/* Landmarks */}
          {cityPlan.landmarks.map(landmark => (
            <LandmarkMesh
              key={landmark.id}
              landmark={landmark}
              isSelected={selectedId === landmark.id}
              onHover={onHover}
              onSelect={handleSelect}
            />
          ))}
          
          {/* Controls */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={20}
            maxDistance={150}
            maxPolarAngle={Math.PI / 2.2}
            minPolarAngle={0.2}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
