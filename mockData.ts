export interface Member {
  id: string;
  name: string;
  avatar: string;
  restaurantCount: number;
  specialty: string;
}

export interface Scene {
  id: string;
  name: string;
  icon: string;
  restaurantCount: number;
}

export interface Restaurant {
  id: string;
  name: string;
  category: string;
  image: string;
  rating: number;
  priceRange: string;
  address: string;
  description: string;
  recommendedBy: string[];
  scenes: string[];
  tags: string[];
  latitude: number;
  longitude: number;
}

export const mockMembers: Member[] = [
  {
    id: 'm1',
    name: '田中太郎',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    restaurantCount: 15,
    specialty: 'イタリアン通',
  },
  {
    id: 'm2',
    name: '佐藤花子',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    restaurantCount: 23,
    specialty: '和食マニア',
  },
  {
    id: 'm3',
    name: '鈴木一郎',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    restaurantCount: 18,
    specialty: 'ラーメン評論家',
  },
  {
    id: 'm4',
    name: '高橋美咲',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    restaurantCount: 12,
    specialty: 'カフェ巡り',
  },
  {
    id: 'm5',
    name: '伊藤健',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    restaurantCount: 20,
    specialty: '肉料理専門',
  },
  {
    id: 'm6',
    name: '山田さくら',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    restaurantCount: 16,
    specialty: 'スイーツ好き',
  },
];

export const mockScenes: Scene[] = [
  { id: 's1', name: 'デート', icon: '💑', restaurantCount: 28 },
  { id: 's2', name: '接待', icon: '🤝', restaurantCount: 15 },
  { id: 's3', name: '家族', icon: '👨‍👩‍👧‍👦', restaurantCount: 22 },
  { id: 's4', name: '友人', icon: '🎉', restaurantCount: 35 },
  { id: 's5', name: 'ランチ', icon: '🍱', restaurantCount: 42 },
  { id: 's6', name: '一人飯', icon: '🍜', restaurantCount: 18 },
];

export const mockRestaurants: Restaurant[] = [
  {
    id: 'r1',
    name: 'トラットリア・ダ・ジョルジョ',
    category: 'イタリアン',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop',
    rating: 4.8,
    priceRange: '¥¥¥',
    address: '東京都渋谷区神宮前3-12-5',
    description: '本格的なナポリピッツァが味わえる隠れ家イタリアン。シェフは現地で修行を積んだ実力派。',
    recommendedBy: ['m1', 'm4'],
    scenes: ['s1', 's4'],
    tags: ['ピッツァ', 'ワイン', '隠れ家'],
    latitude: 35.6695,
    longitude: 139.7120,
  },
  {
    id: 'r2',
    name: '鮨 やま口',
    category: '寿司',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&h=400&fit=crop',
    rating: 4.9,
    priceRange: '¥¥¥¥',
    address: '東京都中央区銀座8-7-19',
    description: '銀座の一流寿司店。旬の魚介を使った江戸前寿司が絶品。カウンター8席のみの完全予約制。',
    recommendedBy: ['m2', 'm5'],
    scenes: ['s1', 's2'],
    tags: ['寿司', '高級', '接待'],
    latitude: 35.6708,
    longitude: 139.7634,
  },
  {
    id: 'r3',
    name: 'ラーメン一龍',
    category: 'ラーメン',
    image: 'https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=600&h=400&fit=crop',
    rating: 4.5,
    priceRange: '¥',
    address: '東京都新宿区歌舞伎町1-2-3',
    description: '深夜まで営業する人気ラーメン店。濃厚な豚骨スープと自家製麺が自慢。',
    recommendedBy: ['m3', 'm5'],
    scenes: ['s4', 's5', 's6'],
    tags: ['ラーメン', '深夜営業', 'コスパ'],
    latitude: 35.6938,
    longitude: 139.7006,
  },
  {
    id: 'r4',
    name: 'カフェ・ド・パリ',
    category: 'カフェ',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop',
    rating: 4.6,
    priceRange: '¥¥',
    address: '東京都目黒区自由が丘2-9-15',
    description: 'パリの雰囲気を再現したおしゃれなカフェ。自家製ケーキとこだわりのコーヒーが人気。',
    recommendedBy: ['m4', 'm6'],
    scenes: ['s1', 's4', 's5'],
    tags: ['カフェ', 'スイーツ', 'おしゃれ'],
    latitude: 35.6082,
    longitude: 139.6683,
  },
  {
    id: 'r5',
    name: 'ステーキハウス 牛太郎',
    category: 'ステーキ',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=600&h=400&fit=crop',
    rating: 4.7,
    priceRange: '¥¥¥',
    address: '東京都港区赤坂3-14-6',
    description: 'A5ランクの黒毛和牛を使用した絶品ステーキが味わえる。ワインの品揃えも豊富。',
    recommendedBy: ['m5', 'm1'],
    scenes: ['s1', 's2', 's4'],
    tags: ['ステーキ', '和牛', 'ワイン'],
    latitude: 35.6762,
    longitude: 139.7372,
  },
  {
    id: 'r6',
    name: '天ぷら 天心',
    category: '天ぷら',
    image: 'https://images.unsplash.com/photo-1565299543923-37dd37887442?w=600&h=400&fit=crop',
    rating: 4.8,
    priceRange: '¥¥¥¥',
    address: '東京都千代田区丸の内1-6-2',
    description: '目の前で揚げる天ぷらをカウンターで堪能。季節の食材を使った繊細な味わい。',
    recommendedBy: ['m2', 'm1'],
    scenes: ['s2', 's3'],
    tags: ['天ぷら', '高級', '和食'],
    latitude: 35.6810,
    longitude: 139.7655,
  },
  {
    id: 'r7',
    name: 'ビストロ・ル・プティ',
    category: 'フレンチ',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop',
    rating: 4.6,
    priceRange: '¥¥¥',
    address: '東京都港区麻布十番2-3-12',
    description: 'カジュアルな雰囲気で本格フレンチが楽しめる。ワインとのマリアージュが絶妙。',
    recommendedBy: ['m1', 'm4'],
    scenes: ['s1', 's4'],
    tags: ['フレンチ', 'ワイン', 'カジュアル'],
    latitude: 35.6551,
    longitude: 139.7374,
  },
  {
    id: 'r8',
    name: 'そば処 竹の子',
    category: '蕎麦',
    image: 'https://images.unsplash.com/photo-1618841557871-b4664fbf0cb3?w=600&h=400&fit=crop',
    rating: 4.5,
    priceRange: '¥¥',
    address: '東京都世田谷区三軒茶屋1-35-15',
    description: '石臼挽きの十割そばが自慢。手打ちの技術が光る老舗蕎麦店。',
    recommendedBy: ['m2', 'm3'],
    scenes: ['s5', 's6'],
    tags: ['蕎麦', '手打ち', '老舗'],
    latitude: 35.6433,
    longitude: 139.6693,
  },
];
