import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { CityInputs, ScenarioType } from '@/types/city';
import { Users, Car, Zap, Leaf, TreePine, LayoutGrid } from 'lucide-react';

interface ControlPanelProps {
  inputs: CityInputs;
  onChange: (inputs: CityInputs) => void;
  stats?: {
    totalBuildings: number;
    residentialBuildings: number;
    commercialBuildings: number;
    industrialBuildings: number;
    greenAreaCount: number;
    roadCount: number;
    sustainabilityScore: number;
    populationDensity: number;
  };
}

export function ControlPanel({ inputs, onChange, stats }: ControlPanelProps) {
  const handleChange = (key: keyof CityInputs, value: number | string) => {
    onChange({ ...inputs, [key]: value });
  };

  return (
    <div className="flex flex-col gap-4 p-4 h-full overflow-y-auto">
      <Card className="glass-panel border-0">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <LayoutGrid className="w-5 h-5 text-primary" />
            City Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Population */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2 text-sm font-medium">
                <Users className="w-4 h-4 text-zone-residential" />
                Population
              </Label>
              <span className="font-mono text-sm text-muted-foreground">
                {inputs.population.toLocaleString()}
              </span>
            </div>
            <Slider
              value={[inputs.population]}
              onValueChange={([v]) => handleChange('population', v)}
              min={10000}
              max={1000000}
              step={10000}
              className="py-1"
            />
          </div>

          {/* Traffic Density */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2 text-sm font-medium">
                <Car className="w-4 h-4 text-zone-road" />
                Traffic Density
              </Label>
              <span className="font-mono text-sm text-muted-foreground">
                {inputs.trafficDensity}%
              </span>
            </div>
            <Slider
              value={[inputs.trafficDensity]}
              onValueChange={([v]) => handleChange('trafficDensity', v)}
              min={0}
              max={100}
              step={5}
              className="py-1"
            />
          </div>

          {/* Energy Demand */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2 text-sm font-medium">
                <Zap className="w-4 h-4 text-zone-commercial" />
                Energy Demand
              </Label>
              <span className="font-mono text-sm text-muted-foreground">
                {inputs.energyDemand}%
              </span>
            </div>
            <Slider
              value={[inputs.energyDemand]}
              onValueChange={([v]) => handleChange('energyDemand', v)}
              min={0}
              max={100}
              step={5}
              className="py-1"
            />
          </div>

          {/* Renewable Energy */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2 text-sm font-medium">
                <Leaf className="w-4 h-4 text-zone-green" />
                Renewable Energy
              </Label>
              <span className="font-mono text-sm text-muted-foreground">
                {inputs.renewablePercent}%
              </span>
            </div>
            <Slider
              value={[inputs.renewablePercent]}
              onValueChange={([v]) => handleChange('renewablePercent', v)}
              min={0}
              max={100}
              step={5}
              className="py-1"
            />
          </div>

          {/* Green Priority */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-sm font-medium">
              <TreePine className="w-4 h-4 text-zone-green" />
              Green Space Priority
            </Label>
            <Select
              value={inputs.greenPriority}
              onValueChange={(v) => handleChange('greenPriority', v)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Scenario Type */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Scenario Type</Label>
            <Select
              value={inputs.scenarioType}
              onValueChange={(v) => handleChange('scenarioType', v as ScenarioType)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="baseline">Baseline</SelectItem>
                <SelectItem value="sustainable">Sustainable</SelectItem>
                <SelectItem value="high-density">High Density</SelectItem>
                <SelectItem value="eco-friendly">Eco-Friendly</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Stats Card */}
      {stats && (
        <Card className="glass-panel border-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold">City Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total Buildings</span>
              <Badge variant="secondary" className="font-mono">{stats.totalBuildings}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Residential</span>
              <Badge className="bg-zone-residential/20 text-zone-residential font-mono">
                {stats.residentialBuildings}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Commercial</span>
              <Badge className="bg-zone-commercial/20 text-zone-commercial font-mono">
                {stats.commercialBuildings}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Industrial</span>
              <Badge className="bg-zone-industrial/20 text-zone-industrial font-mono">
                {stats.industrialBuildings}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Green Spaces</span>
              <Badge className="bg-zone-green/20 text-zone-green font-mono">
                {stats.greenAreaCount}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Roads</span>
              <Badge variant="secondary" className="font-mono">{stats.roadCount}</Badge>
            </div>
            
            <div className="pt-3 border-t border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Sustainability Score</span>
                <span className="font-mono text-lg font-bold text-accent">
                  {stats.sustainabilityScore}%
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-zone-green to-accent rounded-full transition-all duration-500"
                  style={{ width: `${stats.sustainabilityScore}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-sm text-muted-foreground">Pop. Density</span>
              <span className="font-mono text-sm">{stats.populationDensity}/km²</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
