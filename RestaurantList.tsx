import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Star, MapPin } from 'lucide-react';
import { Restaurant } from '../data/mockData';

interface RestaurantListProps {
  restaurants: Restaurant[];
  onSelectRestaurant: (restaurant: Restaurant) => void;
  selectedRestaurant: Restaurant | null;
}

export function RestaurantList({ restaurants, onSelectRestaurant, selectedRestaurant }: RestaurantListProps) {
  if (restaurants.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <p className="text-muted-foreground">
            条件に合うお店が見つかりませんでした
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl">おすすめのお店</h2>
        <Badge variant="secondary">{restaurants.length}軒</Badge>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {restaurants.map((restaurant) => (
          <Card
            key={restaurant.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedRestaurant?.id === restaurant.id
                ? 'ring-2 ring-orange-500'
                : ''
            }`}
            onClick={() => onSelectRestaurant(restaurant)}
          >
            <CardContent className="p-0">
              <div className="flex gap-4">
                <div className="w-48 h-48 flex-shrink-0">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover rounded-l-lg"
                  />
                </div>
                
                <div className="flex-1 py-4 pr-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl mb-1">{restaurant.name}</h3>
                      <Badge variant="outline" className="mb-2">
                        {restaurant.category}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{restaurant.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {restaurant.description}
                  </p>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="line-clamp-1">{restaurant.address}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {restaurant.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
