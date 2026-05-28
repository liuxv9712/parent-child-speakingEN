import { videoAssets, imageAssets } from './assets';

export interface Scene {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  image: string;
  videos: string[];
  keywords: string[];
}

export const scenes: Scene[] = [
  {
    id: 'wake',
    name: '起床',
    nameEn: 'Wake Up',
    description: '早上起床，和宝宝一起学英语，开启美好的一天！',
    image: imageAssets['wake'],
    videos: [videoAssets['wake-1']],
    keywords: ['起床', '早晨', '早上好', 'wake up', 'morning']
  },
  {
    id: 'wash-face',
    name: '洗脸',
    nameEn: 'Wash Face',
    description: '洗脸时间到！教宝宝认识五官和洗漱用品。',
    image: imageAssets['wash-face'],
    videos: [videoAssets['wash-face-1']],
    keywords: ['洗脸', '洗漱', 'face', 'wash']
  },
  {
    id: 'brush',
    name: '刷牙',
    nameEn: 'Brush Teeth',
    description: '刷牙歌来啦！培养宝宝良好的口腔卫生习惯。',
    image: imageAssets['brush'],
    videos: [videoAssets['brush-1']],
    keywords: ['刷牙', '牙齿', 'brush', 'teeth']
  },
  {
    id: 'wash-hand',
    name: '洗手',
    nameEn: 'Wash Hands',
    description: '饭前便后要洗手，学习正确的洗手步骤！',
    image: imageAssets['wash-hand'],
    videos: [videoAssets['wash-hand-1']],
    keywords: ['洗手', '卫生', 'wash', 'hands']
  },
  {
    id: 'eat',
    name: '吃饭',
    nameEn: 'Eat Meal',
    description: '吃饭时间到！学习各种食物的英文名称。',
    image: imageAssets['eat'],
    videos: [videoAssets['eat-1']],
    keywords: ['吃饭', '食物', 'eat', 'food', 'meal']
  },
  {
    id: 'dress',
    name: '穿衣服',
    nameEn: 'Get Dressed',
    description: '自己穿衣服，学习衣物的英文表达！',
    image: imageAssets['dress'],
    videos: [videoAssets['dress-1'], videoAssets['dress-2']],
    keywords: ['穿衣服', '衣物', 'dress', 'clothes', 'shoes']
  },
  {
    id: 'play',
    name: '玩玩具',
    nameEn: 'Play Toys',
    description: '玩具时间！学习玩具相关的英语词汇。',
    image: imageAssets['play'],
    videos: [videoAssets['play-1']],
    keywords: ['玩具', '玩耍', 'play', 'toys', 'clean up']
  },
  {
    id: 'bath',
    name: '洗澡',
    nameEn: 'Take a Bath',
    description: '洗澡歌来啦！让宝宝爱上洗澡时间。',
    image: imageAssets['bath'],
    videos: [videoAssets['bath-1']],
    keywords: ['洗澡', '沐浴', 'bath', 'water']
  },
  {
    id: 'diaper',
    name: '换尿布',
    nameEn: 'Change Diaper',
    description: '换尿布时间，学习相关的日常英语表达。',
    image: imageAssets['diaper'],
    videos: [videoAssets['diaper-1']],
    keywords: ['尿布', 'potty', 'diaper', 'change']
  },
  {
    id: 'sleep',
    name: '入睡',
    nameEn: 'Go to Sleep',
    description: '晚安！听着温柔的摇篮曲进入梦乡。',
    image: imageAssets['sleep'],
    videos: [videoAssets['sleep-1'], videoAssets['sleep-2']],
    keywords: ['睡觉', '晚安', 'sleep', 'night', 'goodnight']
  }
];

export const getSceneById = (id: string): Scene | undefined => {
  return scenes.find(scene => scene.id === id);
};

export const searchScenes = (query: string): Scene[] => {
  const lowerQuery = query.toLowerCase();
  return scenes.filter(scene => 
    scene.name.toLowerCase().includes(lowerQuery) ||
    scene.nameEn.toLowerCase().includes(lowerQuery) ||
    scene.keywords.some(keyword => keyword.toLowerCase().includes(lowerQuery))
  );
};
