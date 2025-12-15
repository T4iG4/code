import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Star, MapPin, Phone, Clock, X, ExternalLink } from 'lucide-react';
import { Restaurant, Member, Scene } from '../data/mockData';

interface RestaurantDetailProps {
  restaurant: Restaurant;
  members: Member[];
  scenes: Scene[];
  onClose: () => void;
}

export function RestaurantDetail({ restaurant, members, scenes, onClose }: RestaurantDetailProps) {
  const recommendedMembers = members.filter(m => restaurant.recommendedBy.includes(m.id));
  const restaurantScenes = scenes.filter(s => restaurant.scenes.includes(s.id));

  return (
    <Card className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-auto">
      <CardHeader className="relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="w-full h-48 -mx-6 -mt-6 mb-4">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover rounded-t-lg"
          />
        </div>
        <CardTitle className="pr-8">{restaurant.name}</CardTitle>
        <div className="flex items-center gap-2 mt-2">
          <Badge variant="outline">{restaurant.category}</Badge>
          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm">{restaurant.rating}</span>
          </div>
          <span className="text-sm text-muted-foreground">{restaurant.priceRange}</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* 説明 */}
        <div>
          <p className="text-sm">{restaurant.description}</p>
        </div>

        <Separator />

        {/* 基本情報 */}
        <div className="space-y-3">
          <h4>基本情報</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground flex-shrink-0" />
              <span>{restaurant.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">03-1234-5678</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">11:00 - 22:00</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* おすすめシーン */}
        <div>
          <h4 className="mb-3">おすすめシーン</h4>
          <div className="flex flex-wrap gap-2">
            {restaurantScenes.map((scene) => (
              <Badge key={scene.id} variant="secondary" className="gap-1">
                <span>{scene.icon}</span>
                {scene.name}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* タグ */}
        <div>
          <h4 className="mb-3">特徴</h4>
          <div className="flex flex-wrap gap-2">
            {restaurant.tags.map((tag, index) => (
              <Badge key={index} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* おすすめしたメンバー */}
        <div>
          <h4 className="mb-3">おすすめメンバー</h4>
          <div className="space-y-3">
            {recommendedMembers.map((member) => (
              <div key={member.id} className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback>{member.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm">{member.name}</p>
                  <p className="text-xs text-muted-foreground">{member.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* アクションボタン */}
        <div className="space-y-2">
          <Button className="w-full gap-2" variant="default">
            <MapPin className="w-4 h-4" />
            Googleマップで開く
          </Button>
          <Button className="w-full gap-2" variant="outline">
            <ExternalLink className="w-4 h-4" />
            詳細情報を見る
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
