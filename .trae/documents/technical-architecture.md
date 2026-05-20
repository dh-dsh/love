## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend["前端层"]
        HTML[HTML 结构层]
        CSS[CSS 样式层]
        JS[JavaScript 逻辑层]
        Canvas[Canvas 渲染层]
    end

    subgraph Assets["资源层"]
        Fonts[Web 字体文件]
        Music[背景音乐文件]
        Images[图像资源]
    end

    subgraph External["外部服务"]
        GoogleFonts[Google Fonts CDN]
        AudioAPI[Web Audio API]
    end

    Frontend --> Assets
    Frontend --> External
```

## 2. 技术选型

- **前端框架**：纯 HTML5 + CSS3 + JavaScript（无需框架，保持轻量）
- **构建工具**：无需构建工具，直接运行
- **样式方案**：原生 CSS3 + CSS Variables（自定义属性）+ CSS Animations
- **图形渲染**：HTML5 Canvas API（用于爱心粒子系统）
- **音频处理**：HTML5 Audio API + Web Audio API（可选音频可视化）
- **字体服务**：Google Fonts（Playfair Display, Lato, Dancing Script, Noto Serif SC, Noto Sans SC）
- **响应式方案**：CSS Media Queries + Flexbox/Grid 布局
- **动画实现**：CSS Animations + JavaScript requestAnimationFrame

## 3. 文件结构

```
love/
├── index.html          # 主页面结构
├── css/
│   └── styles.css      # 样式文件（含动画定义）
├── js/
│   ├── main.js         # 主逻辑控制
│   ├── particles.js    # 爱心粒子系统
│   └── audio.js        # 音频控制模块
├── assets/
│   ├── music/
│   │   └── romance.mp3 # 背景音乐文件
│   └── images/         # 图像资源（如需要）
└── README.md           # 项目说明文档
```

## 4. 模块说明

### 4.1 HTML 结构 (index.html)
- 语义化标签：header, main, section, footer
- Canvas 元素用于粒子渲染
- Audio 元素用于背景音乐
- ARIA 标签增强可访问性

### 4.2 CSS 样式 (css/styles.css)
- CSS 自定义属性定义颜色主题
- 响应式媒体查询（3 个断点）
- 关键帧动画定义（爱心脉动、文字渐显、背景流动）
- Flexbox/Grid 布局系统
- 过渡效果和变换

### 4.3 JavaScript 模块

#### main.js - 主控制器
- DOMContentLoaded 事件监听
- 初始化各子模块
- 协调动画时间轴
- 处理窗口 resize 事件

#### particles.js - 粒子系统
- Heart 类定义单个爱心粒子
- ParticleSystem 类管理所有粒子
- 物理模拟：位置、速度、加速度、旋转
- 渲染循环使用 requestAnimationFrame
- 性能优化：对象池、视口裁剪

#### audio.js - 音频控制
- Audio 对象封装
- 播放/暂停/音量控制
- 自动播放策略处理（用户交互后播放）
- 可选：音频频谱分析可视化

## 5. 性能优化策略

- **图片优化**：使用 WebP 格式，提供多倍图
- **字体加载**：font-display: swap 避免阻塞
- **动画性能**：使用 transform 和 opacity 触发 GPU 加速
- **粒子数量**：根据设备性能动态调整（桌面 100+，移动端 50）
- **懒加载**：非首屏内容延迟加载
- **代码压缩**：生产环境使用 minified 版本

## 6. 兼容性要求

- **浏览器支持**：Chrome 60+, Firefox 55+, Safari 12+, Edge 79+
- **降级方案**：不支持 Canvas 时显示静态背景；不支持 Audio API 时显示播放按钮
- **Polyfill**：必要时添加 CSS 自定义属性的 polyfill
