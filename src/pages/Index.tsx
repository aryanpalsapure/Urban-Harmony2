import { useState, useMemo, useCallback } from 'react';
import { CityScene } from '@/components/city/CityScene';
import { ControlPanel } from '@/components/ControlPanel';
import { AIExplanationPanel } from '@/components/AIExplanationPanel';
import { generateCity, getCityStats } from '@/utils/cityGenerator';
import type { CityInputs } from '@/types/city';
import { Badge } from '@/components/ui/badge';
import { Map, Building2, TreePine, Waves, Car } from 'lucide-react';

const defaultInputs: CityInputs = {
  population: 250000,
  trafficDensity: 50,
  energyDemand: 60,
  renewablePercent: 40,
  greenPriority: 'medium',
  scenarioType: 'sustainable',
};

export default function Index() {
  const [inputs, setInputs] = useState<CityInputs>(defaultInputs);
  const [hoveredItem, setHoveredItem] = useState<{ type: string; label: string } | null>(null);
  const [selectedItem, setSelectedItem] = useState<{ type: string; id: string; label: string } | null>(null);

  const cityPlan = useMemo(() => generateCity(inputs), [inputs]);
  const stats = useMemo(() => getCityStats(inputs, cityPlan), [inputs, cityPlan]);

  const handleHover = useCallback((item: { type: string; label: string } | null) => {
    setHoveredItem(item);
  }, []);

  const handleSelect = useCallback((item: { type: string; id: string; label: string } | null) => {
    setSelectedItem(item);
  }, []);

  return (
    <div className="h-screen w-screen flex flex-col bg-background overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 h-16 px-6 flex items-center justify-between border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Map className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Smart City Planner</h1>
            <p className="text-xs text-muted-foreground">Generative AI Urban Design</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="gap-1.5 py-1">
            <Building2 className="w-3.5 h-3.5" />
            {stats.totalBuildings} Buildings
          </Badge>
          <Badge variant="secondary" className="gap-1.5 py-1">
            <TreePine className="w-3.5 h-3.5" />
            {stats.greenAreaCount} Parks
          </Badge>
          <Badge variant="secondary" className="gap-1.5 py-1">
            <Car className="w-3.5 h-3.5" />
            {stats.roadCount} Roads
          </Badge>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Controls */}
        <aside className="w-80 flex-shrink-0 border-r border-border bg-card/30 overflow-hidden">
          <ControlPanel inputs={inputs} onChange={setInputs} stats={stats} />
        </aside>

        {/* Center - 3D City View */}
        <main className="flex-1 relative">
          <CityScene
            cityPlan={cityPlan}
            onHover={handleHover}
            onSelect={handleSelect}
          />
          
          {/* Hover Tooltip */}
          {hoveredItem && (
            <div className="absolute top-4 left-4 glass-panel px-4 py-2 rounded-lg pointer-events-none">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${
                  hoveredItem.type === 'residential' ? 'bg-zone-residential' :
                  hoveredItem.type === 'commercial' ? 'bg-zone-commercial' :
                  hoveredItem.type === 'industrial' ? 'bg-zone-industrial' :
                  hoveredItem.type === 'green' ? 'bg-zone-green' :
                  hoveredItem.type === 'water' ? 'bg-zone-water' :
                  'bg-muted-foreground'
                }`} />
                <span className="text-sm font-medium">{hoveredItem.label}</span>
              </div>
            </div>
          )}
          
          {/* Selected Item Details */}
          {selectedItem && (
            <div className="absolute bottom-4 left-4 glass-panel px-4 py-3 rounded-lg max-w-xs">
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-3 h-3 rounded-full ${
                  selectedItem.type === 'residential' ? 'bg-zone-residential' :
                  selectedItem.type === 'commercial' ? 'bg-zone-commercial' :
                  selectedItem.type === 'industrial' ? 'bg-zone-industrial' :
                  selectedItem.type === 'green' ? 'bg-zone-green' :
                  selectedItem.type === 'water' ? 'bg-zone-water' :
                  selectedItem.type === 'transit' ? 'bg-zone-transit' :
                  'bg-muted-foreground'
                }`} />
                <span className="font-semibold">{selectedItem.label}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Click anywhere else to deselect
              </p>
            </div>
          )}

          {/* Controls hint */}
          <div className="absolute bottom-4 right-4 glass-panel px-3 py-2 rounded-lg">
            <p className="text-xs text-muted-foreground">
              <span className="font-medium">Controls:</span> Drag to rotate • Scroll to zoom • Shift+Drag to pan
            </p>
          </div>
        </main>

        {/* Right Panel - AI Analysis */}
        <aside className="w-96 flex-shrink-0 border-l border-border bg-card/30 overflow-hidden">
          <AIExplanationPanel inputs={inputs} stats={stats} />
        </aside>
      </div>
    </div>
  );
}
