import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Scene } from '../data/mockData';
import { X } from 'lucide-react';

interface SceneFilterProps {
  scenes: Scene[];
  selectedScene: Scene | null;
  onSelectScene: (scene: Scene | null) => void;
}

export function SceneFilter({ scenes, selectedScene, onSelectScene }: SceneFilterProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>🎬 シーン別で探す</span>
          {selectedScene && (
            <button
              onClick={() => onSelectScene(null)}
              className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              クリア
            </button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {scenes.map((scene) => (
            <button
              key={scene.id}
              onClick={() => onSelectScene(selectedScene?.id === scene.id ? null : scene)}
              className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                selectedScene?.id === scene.id
                  ? 'border-amber-500 bg-amber-50'
                  : 'border-gray-200 hover:border-amber-300 hover:bg-amber-50/50'
              }`}
            >
              <div className="text-3xl">{scene.icon}</div>
              <div className="text-center">
                <p className="text-sm">{scene.name}</p>
                <Badge variant="secondary" className="mt-1 text-xs">
                  {scene.restaurantCount}軒
                </Badge>
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
