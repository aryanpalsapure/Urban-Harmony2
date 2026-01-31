import type { CityInputs, CityPlan, Building, Zone, Road, GreenSpace, Landmark, WaterBody } from '@/types/city';

// Seeded random for consistent city generation
function seededRandom(seed: number) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

// Generate organic curved road path
function generateCurvedRoad(
  startX: number,
  startZ: number,
  endX: number,
  endZ: number,
  seed: number,
  segments: number = 8
): [number, number][] {
  const points: [number, number][] = [];
  const midX = (startX + endX) / 2;
  const midZ = (startZ + endZ) / 2;
  
  // Add organic curve offset
  const curveOffset = (seededRandom(seed) - 0.5) * 15;
  
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const x = startX + (endX - startX) * t;
    const z = startZ + (endZ - startZ) * t;
    
    // Bezier-like curve
    const curveFactor = Math.sin(t * Math.PI);
    const perpX = -(endZ - startZ) / Math.sqrt((endX - startX) ** 2 + (endZ - startZ) ** 2);
    const perpZ = (endX - startX) / Math.sqrt((endX - startX) ** 2 + (endZ - startZ) ** 2);
    
    const offsetX = perpX * curveOffset * curveFactor;
    const offsetZ = perpZ * curveOffset * curveFactor;
    
    // Add micro noise for realism
    const noise = (seededRandom(seed + i * 100) - 0.5) * 2;
    
    points.push([x + offsetX + noise, z + offsetZ + noise]);
  }
  
  return points;
}

// Generate irregular polygon for zones
function generateOrganicShape(
  centerX: number,
  centerZ: number,
  baseRadius: number,
  seed: number,
  vertices: number = 8
): [number, number][] {
  const points: [number, number][] = [];
  
  for (let i = 0; i < vertices; i++) {
    const angle = (i / vertices) * Math.PI * 2;
    const radiusVariation = 0.7 + seededRandom(seed + i * 50) * 0.6;
    const radius = baseRadius * radiusVariation;
    
    points.push([
      centerX + Math.cos(angle) * radius,
      centerZ + Math.sin(angle) * radius
    ]);
  }
  
  return points;
}

export function generateCity(inputs: CityInputs): CityPlan {
  const { population, trafficDensity, energyDemand, renewablePercent, greenPriority, scenarioType } = inputs;
  
  // Normalize inputs
  const popScale = population / 500000; // 0.02 - 2
  const trafficScale = trafficDensity / 100;
  const greenScale = greenPriority === 'high' ? 1 : greenPriority === 'medium' ? 0.6 : 0.3;
  const isSustainable = scenarioType === 'sustainable' || scenarioType === 'eco-friendly';
  
  const buildings: Building[] = [];
  const zones: Zone[] = [];
  const roads: Road[] = [];
  const greenSpaces: GreenSpace[] = [];
  const landmarks: Landmark[] = [];
  const waterBodies: WaterBody[] = [];
  
  const cityRadius = 40;
  let seed = population + trafficDensity * 100;
  
  // Generate main arterial roads (curved ring road + radial roads)
  const numArterialRoads = Math.floor(4 + trafficScale * 4);
  
  // Ring road
  const ringPoints: [number, number][] = [];
  for (let i = 0; i <= 32; i++) {
    const angle = (i / 32) * Math.PI * 2;
    const radius = cityRadius * 0.7 + (seededRandom(seed + i) - 0.5) * 5;
    ringPoints.push([Math.cos(angle) * radius, Math.sin(angle) * radius]);
  }
  roads.push({ id: 'ring-road', points: ringPoints, width: 3, type: 'arterial' });
  
  // Radial roads from center
  for (let i = 0; i < numArterialRoads; i++) {
    const angle = (i / numArterialRoads) * Math.PI * 2 + seededRandom(seed + i * 200) * 0.3;
    roads.push({
      id: `arterial-${i}`,
      points: generateCurvedRoad(0, 0, Math.cos(angle) * cityRadius, Math.sin(angle) * cityRadius, seed + i * 300),
      width: 2.5,
      type: 'arterial'
    });
  }
  
  // Secondary roads network
  const numSecondaryRoads = Math.floor(8 + trafficScale * 8);
  for (let i = 0; i < numSecondaryRoads; i++) {
    const startAngle = seededRandom(seed + i * 400) * Math.PI * 2;
    const endAngle = startAngle + (seededRandom(seed + i * 401) - 0.5) * Math.PI;
    const innerRadius = 10 + seededRandom(seed + i * 402) * 20;
    const outerRadius = innerRadius + 10 + seededRandom(seed + i * 403) * 15;
    
    roads.push({
      id: `secondary-${i}`,
      points: generateCurvedRoad(
        Math.cos(startAngle) * innerRadius,
        Math.sin(startAngle) * innerRadius,
        Math.cos(endAngle) * outerRadius,
        Math.sin(endAngle) * outerRadius,
        seed + i * 500,
        6
      ),
      width: 1.5,
      type: 'secondary'
    });
  }
  
  // Generate water body (river or lake)
  const riverPoints: [number, number][] = [];
  const riverCurve = seededRandom(seed) > 0.5;
  if (riverCurve) {
    // Curved river
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const x = -cityRadius + t * cityRadius * 2;
      const z = Math.sin(t * Math.PI * 1.5) * 15 + (seededRandom(seed + i * 600) - 0.5) * 5;
      riverPoints.push([x, z - 25]);
    }
  } else {
    // Lake
    for (let i = 0; i <= 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const radius = 12 + (seededRandom(seed + i * 700) - 0.5) * 6;
      riverPoints.push([
        Math.cos(angle) * radius - 20,
        Math.sin(angle) * radius * 0.6 - 20
      ]);
    }
  }
  waterBodies.push({ id: 'main-water', points: riverPoints, type: riverCurve ? 'river' : 'lake' });
  
  // Generate zones with organic shapes
  const zoneConfigs = [
    { type: 'residential' as const, count: Math.floor(4 + popScale * 3), baseRadius: 8, distanceFromCenter: 20 },
    { type: 'commercial' as const, count: Math.floor(2 + popScale * 2), baseRadius: 6, distanceFromCenter: 10 },
    { type: 'industrial' as const, count: Math.floor(1 + popScale), baseRadius: 7, distanceFromCenter: 30 },
  ];
  
  zoneConfigs.forEach(config => {
    for (let i = 0; i < config.count; i++) {
      const angle = seededRandom(seed + i * 800 + config.type.length * 100) * Math.PI * 2;
      const distance = config.distanceFromCenter + (seededRandom(seed + i * 801) - 0.5) * 15;
      const x = Math.cos(angle) * distance;
      const z = Math.sin(angle) * distance;
      
      zones.push({
        id: `${config.type}-${i}`,
        type: config.type,
        position: [x, 0, z],
        size: [config.baseRadius * 2, 0.1, config.baseRadius * 2],
        rotation: seededRandom(seed + i * 802) * Math.PI * 2,
        density: 0.5 + seededRandom(seed + i * 803) * 0.5
      });
      
      // Generate buildings within zones
      const buildingCount = Math.floor(3 + popScale * 4 * (config.type === 'residential' ? 1.5 : 1));
      for (let j = 0; j < buildingCount; j++) {
        const bAngle = seededRandom(seed + i * 900 + j * 10) * Math.PI * 2;
        const bDist = seededRandom(seed + i * 901 + j * 10) * config.baseRadius * 0.7;
        const bx = x + Math.cos(bAngle) * bDist;
        const bz = z + Math.sin(bAngle) * bDist;
        
        let height = 1 + seededRandom(seed + i * 902 + j * 10) * 3;
        if (config.type === 'commercial') height *= 1.5;
        if (config.type === 'industrial') height *= 0.7;
        if (scenarioType === 'high-density') height *= 1.5;
        
        const width = 1.5 + seededRandom(seed + i * 903 + j * 10) * 1.5;
        const depth = 1.5 + seededRandom(seed + i * 904 + j * 10) * 1.5;
        
        buildings.push({
          id: `building-${config.type}-${i}-${j}`,
          position: [bx, height / 2, bz],
          size: [width, height, depth],
          type: config.type,
          height
        });
      }
    }
  });
  
  // Generate green spaces
  const numGreenSpaces = Math.floor(3 + greenScale * 6);
  for (let i = 0; i < numGreenSpaces; i++) {
    const angle = seededRandom(seed + i * 1000) * Math.PI * 2;
    const distance = 5 + seededRandom(seed + i * 1001) * (cityRadius - 10);
    
    greenSpaces.push({
      id: `green-${i}`,
      position: [Math.cos(angle) * distance, 0, Math.sin(angle) * distance],
      radius: 4 + seededRandom(seed + i * 1002) * (isSustainable ? 6 : 3),
      density: 0.5 + greenScale * 0.5
    });
  }
  
  // Generate landmarks
  landmarks.push(
    { id: 'hospital', type: 'hospital', position: [15, 0, 10], label: 'City Hospital' },
    { id: 'school', type: 'school', position: [-12, 0, 15], label: 'Central School' },
    { id: 'transit', type: 'transit', position: [0, 0, 0], label: 'Metro Hub' },
    { id: 'power', type: 'power', position: [25, 0, -20], label: renewablePercent > 50 ? 'Solar Farm' : 'Power Station' }
  );
  
  if (greenScale > 0.7) {
    landmarks.push({ id: 'park', type: 'park', position: [-20, 0, 5], label: 'Central Park' });
  }
  
  return { zones, roads, buildings, greenSpaces, landmarks, waterBodies };
}

export function getCityStats(inputs: CityInputs, plan: CityPlan) {
  const totalBuildings = plan.buildings.length;
  const residentialBuildings = plan.buildings.filter(b => b.type === 'residential').length;
  const commercialBuildings = plan.buildings.filter(b => b.type === 'commercial').length;
  const industrialBuildings = plan.buildings.filter(b => b.type === 'industrial').length;
  const greenAreaCount = plan.greenSpaces.length;
  const roadCount = plan.roads.length;
  
  const sustainabilityScore = Math.min(100, Math.floor(
    inputs.renewablePercent * 0.4 +
    (inputs.greenPriority === 'high' ? 30 : inputs.greenPriority === 'medium' ? 15 : 5) +
    (100 - inputs.trafficDensity) * 0.2 +
    (inputs.scenarioType === 'sustainable' || inputs.scenarioType === 'eco-friendly' ? 20 : 0)
  ));
  
  return {
    totalBuildings,
    residentialBuildings,
    commercialBuildings,
    industrialBuildings,
    greenAreaCount,
    roadCount,
    sustainabilityScore,
    populationDensity: Math.floor(inputs.population / (Math.PI * 40 * 40) * 1000) // per km²
  };
}
