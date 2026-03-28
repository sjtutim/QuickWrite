# 快写 - Manus 风格 AI 写作界面设计

## 设计理念

**"少即是多，隐于无形"**

借鉴 Manus 的设计哲学，界面应该像一位隐形的助手——在你需要时出现，不干扰你的创作流。AI 不是工具栏上的按钮，而是融入每个交互的上下文感知智能。

## 视觉风格

### 色彩系统

```
主色调：
- 背景色：#FDFCF8 (温暖米白，不刺眼)
- 主文字：#1A1A1A (接近黑，但不纯黑)
- 次级文字：#6B6B6B (柔和灰)
- 辅助灰：#E8E6E1 (边框/分隔线)

强调色：
- AI 主题色：#2563EB (信任蓝，不刺眼)
- AI 浅色：#DBEAFE (浅蓝背景)
- 成功绿：#059669
- 警告黄：#D97706

知识分类色：
- 文档：#8B5CF6 (紫)
- 笔记：#F59E0B (琥珀)
- 模板：#10B981 (翠绿)
- 项目：#EC4899 (粉)
```

### 字体系统

```
标题字体："Playfair Display" - 优雅衬线，用于大标题
正文字体："Inter" - 干净无衬线，用于UI和正文
等宽字体："JetBrains Mono" - 代码/引用块

字号：
- 标题：28px/700
- 小标题：18px/600
- 正文：15px/400
- 小字：13px/400
- 微字：11px/500
```

### 间距系统

```
--space-xs: 4px
--space-sm: 8px
--space-md: 12px
--space-lg: 16px
--space-xl: 24px
--space-2xl: 32px
--space-3xl: 48px
```

## 界面结构

### 三栏布局

```
┌─────────────────┬───────────────────────┬─────────────────┐
│                 │                       │                 │
│   侧边导航      │      主编辑器          │   AI 助手面板    │
│   (240px)       │      (flex: 1)        │   (320px)       │
│                 │                       │                 │
│  - 知识库       │   沉浸式写作区         │  - 智能建议      │
│  - 笔记         │                       │  - 参考引用      │
│  - 模板         │                       │  - AI 对话       │
│  - 风格库       │                       │                 │
│  - 项目         │                       │                 │
│                 │                       │                 │
└─────────────────┴───────────────────────┴─────────────────┘
```

## 核心交互

### 1. 浮动 AI 工具栏

选中文字时，在光标附近浮现圆角工具栏：
- 续写 / 改写 / 总结 / 解释
- 动画：scale 0.9 → 1，opacity 0 → 1，duration 150ms

### 2. 内联建议

AI 建议以幽灵文字形式显示在光标后：
- 浅色文字 (#9CA3AF)
- Tab 接受，Esc 忽略
- 打字时实时更新

### 3. 知识库引用

输入 "@" 触发知识库搜索浮层：
- 实时搜索文档、笔记、模板
- 箭头键导航，Enter 插入引用
- 引用以标签形式显示在编辑器中

### 4. 右侧面板

- 默认折叠，点击 AI 按钮展开
- 显示当前文档的 AI 分析
- 可询问关于文档的问题
- 显示相关参考段落

## 组件规范

### 按钮

```css
/* 主按钮 */
.btn-primary {
  background: #1A1A1A;
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.15s ease;
}

/* 幽灵按钮 */
.btn-ghost {
  background: transparent;
  color: #6B6B6B;
  padding: 6px 12px;
  border-radius: 6px;
}
.btn-ghost:hover {
  background: #F3F4F6;
  color: #1A1A1A;
}

/* AI 按钮 */
.btn-ai {
  background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%);
  color: white;
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.25);
}
```

### 卡片

```css
.card {
  background: white;
  border: 1px solid #E8E6E1;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;
}
.card:hover {
  border-color: #D1D5DB;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
}
```

### 输入框

```css
.input {
  border: 1px solid #E8E6E1;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 14px;
  background: white;
  transition: all 0.15s ease;
}
.input:focus {
  border-color: #2563EB;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  outline: none;
}
```

## 动效规范

### 入场动画

```css
/* 淡入上滑 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
/* duration: 300ms, easing: cubic-bezier(0.4, 0, 0.2, 1) */
```

### 面板展开

```css
/* 从右侧滑入 */
@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
/* duration: 250ms, easing: ease-out */
```

### 悬浮提示

```css
/* 缩放入场 */
@keyframes popIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
/* duration: 150ms, easing: ease-out */
```

## 页面预览

### 主写作界面

![主界面](main-interface.png)

### AI 辅助面板

![AI面板](ai-panel.png)

### 知识库引用

![知识库](knowledge-ref.png)

---

*设计版本: v1.0*
*更新日期: 2026-03-28*
