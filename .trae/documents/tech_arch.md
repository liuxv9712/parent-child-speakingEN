## 1. Architecture Design
```mermaid
flowchart TD
    A[用户浏览器] --> B[React前端]
    B --> C[Assets静态资源]
    C --> D[场景图片]
    C --> E[视频文件]
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: None (纯前端静态网站)
- Database: None

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页，展示场景卡片网格 |
| /scene/:id | 场景详情页，播放视频 |

## 4. Component Structure
```
src/
├── components/
│   ├── Navbar.tsx          # 导航栏组件
│   ├── SceneCard.tsx       # 场景卡片组件
│   ├── SceneGrid.tsx       # 场景卡片网格组件
│   ├── VideoPlayer.tsx     # 视频播放器组件
│   ├── SceneDetail.tsx     # 场景详情组件
│   └── Footer.tsx          # 页脚组件
├── pages/
│   ├── HomePage.tsx        # 首页
│   └── ScenePage.tsx       # 场景详情页
├── data/
│   └── scenes.ts           # 场景数据配置
├── App.tsx                 # 主应用组件
├── main.tsx                # 入口文件
└── index.css               # 全局样式
```

## 5. Data Model
### 5.1 Scene Data Structure
```typescript
interface Scene {
  id: string;
  name: string;           // 中文场景名称
  nameEn: string;         // 英文场景名称
  description: string;    // 场景描述
  image: string;          // 图片路径
  videos: string[];       // 视频路径列表
  keywords: string[];     // 关键词（用于搜索）
}
```

### 5.2 Scene Data (10个场景)
| ID | 场景名称 | 英文名称 | 图片路径 |
|----|----------|----------|----------|
| sleep | 入睡 | Go to Sleep | assets/入睡/睡觉.PNG |
| brush | 刷牙 | Brush Teeth | assets/刷牙/刷牙.PNG |
| eat | 吃饭 | Eat Meal | assets/吃饭/吃饭.PNG |
| diaper | 换尿布 | Change Diaper | assets/换尿布/幻灯片4.PNG |
| wash-hand | 洗手 | Wash Hands | assets/洗手/洗手.PNG |
| bath | 洗澡 | Take a Bath | assets/洗澡/洗澡.PNG |
| wash-face | 洗脸 | Wash Face | assets/洗脸/洗脸.PNG |
| play | 玩玩具 | Play Toys | assets/玩玩具/玩玩具.PNG |
| dress | 穿衣服 | Get Dressed | assets/穿衣服/换衣服.PNG |
| wake | 起床 | Wake Up | assets/起床/起床.PNG |

## 6. Responsive Design
- **桌面端 (>1280px)**: 4列卡片网格，完整导航栏
- **平板端 (768px-1280px)**: 2列卡片网格，简化导航栏
- **移动端 (<768px)**: 1列卡片网格，汉堡菜单

## 7. Asset Management
所有静态资源存放在 `assets/` 目录下，按场景分类：
- 图片格式: PNG
- 视频格式: MP4, MOV
- 使用 vite 的静态资源导入功能
