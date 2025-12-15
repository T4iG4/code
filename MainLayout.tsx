import { useState } from 'react';
import { Header } from './Header';
import { MemberFilter } from './MemberFilter';
import { SceneFilter } from './SceneFilter';
import { RestaurantList } from './RestaurantList';
import { MapView } from './MapView';
import { RestaurantDetail } from './RestaurantDetail';
import { mockMembers, mockScenes, mockRestaurants, Member, Scene, Restaurant } from '../data/mockData';

interface MainLayoutProps {
  onLogout: () => void;
}

export function MainLayout({ onLogout }: MainLayoutProps) {
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [selectedScene, setSelectedScene] = useState<Scene | null>(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  // フィルタリングされたレストラン
  const filteredRestaurants = mockRestaurants.filter(restaurant => {
    if (selectedMember && !restaurant.recommendedBy.includes(selectedMember.id)) {
      return false;
    }
    if (selectedScene && !restaurant.scenes.includes(selectedScene.id)) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onLogout={onLogout}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />
      
      <main className="container mx-auto px-4 py-6">
        {/* フィルターセクション */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <MemberFilter
            members={mockMembers}
            selectedMember={selectedMember}
            onSelectMember={setSelectedMember}
          />
          <SceneFilter
            scenes={mockScenes}
            selectedScene={selectedScene}
            onSelectScene={setSelectedScene}
          />
        </div>

        {/* メインコンテンツエリア */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {viewMode === 'list' ? (
              <RestaurantList
                restaurants={filteredRestaurants}
                onSelectRestaurant={setSelectedRestaurant}
                selectedRestaurant={selectedRestaurant}
              />
            ) : (
              <MapView
                restaurants={filteredRestaurants}
                onSelectRestaurant={setSelectedRestaurant}
              />
            )}
          </div>
          
          <div className="lg:col-span-1">
            {selectedRestaurant ? (
              <RestaurantDetail
                restaurant={selectedRestaurant}
                members={mockMembers}
                scenes={mockScenes}
                onClose={() => setSelectedRestaurant(null)}
              />
            ) : (
              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                <p className="text-muted-foreground">
                  お店を選択すると詳細が表示されます
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
