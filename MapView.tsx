import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Navigation } from 'lucide-react';
import { Restaurant } from '../data/mockData';

interface MapViewProps {
  restaurants: Restaurant[];
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

export function MapView({ restaurants, onSelectRestaurant }: MapViewProps) {
  return (
    <Card className="h-[calc(100vh-24rem)]">
      <CardContent className="p-0 h-full relative">
        {/* マップの背景 */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg flex items-center justify-center">
          <div className="text-center space-y-4">
            <Navigation className="w-16 h-16 mx-auto text-muted-foreground" />
            <div>
              <p className="text-muted-foreground mb-2">
                Google Maps統合エリア
              </p>
              <p className="text-sm text-muted-foreground">
                実装時はGoogle Maps APIを使用してマップを表示します
              </p>
            </div>
          </div>
        </div>
        
        {/* マップ上のマーカー表示（模擬） */}
        <div className="absolute inset-0 p-4 overflow-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {restaurants.map((restaurant, index) => (
              <button
                key={restaurant.id}
                onClick={() => onSelectRestaurant(restaurant)}
                className="bg-white rounded-lg p-3 shadow-md hover:shadow-xl transition-all border border-gray-200 hover:border-orange-500"
                style={{
                  transform: `translate(${index * 20}px, ${index * 30}px)`,
                }}
              >
                <div className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div className="text-left">
                    <p className="text-sm line-clamp-1">{restaurant.name}</p>
                    <Badge variant="secondary" className="mt-1 text-xs">
                      {restaurant.category}
                    </Badge>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
