export type ZoneType = 'residential' | 'commercial' | 'industrial' | 'green' | 'water' | 'transit';

export type ScenarioType = 'baseline' | 'sustainable' | 'high-density' | 'eco-friendly';

export interface CityInputs {
  population: number; // 10000 - 1000000
  trafficDensity: number; // 0 - 100
  energyDemand: number; // 0 - 100
  renewablePercent: number; // 0 - 100
  greenPriority: 'low' | 'medium' | 'high';
  scenarioType: ScenarioType;
}

export interface Zone {
  id: string;
  type: ZoneType;
  position: [number, number, number];
  size: [number, number, number];
  rotation?: number;
  density?: number;
  label?: string;
}

export interface Road {
  id: string;
  points: [number, number][];
  width: number;
  type: 'arterial' | 'secondary' | 'local';
}

export interface Building {
  id: string;
  position: [number, number, number];
  size: [number, number, number];
  type: ZoneType;
  height: number;
}

export interface CityPlan {
  zones: Zone[];
  roads: Road[];
  buildings: Building[];
  landmarks: Landmark[];
  greenSpaces: GreenSpace[];
  waterBodies: WaterBody[];
}

export interface Landmark {
  id: string;
  type: 'hospital' | 'school' | 'transit' | 'power' | 'park';
  position: [number, number, number];
  label: string;
}

export interface GreenSpace {
  id: string;
  position: [number, number, number];
  radius: number;
  density: number; // tree density
}

export interface WaterBody {
  id: string;
  points: [number, number][];
  type: 'river' | 'lake';
}

export interface AIExplanation {
  summary: string;
  zoneRationale: string;
  trafficAnalysis: string;
  sustainabilityScore: number;
  recommendations: string[];
}
