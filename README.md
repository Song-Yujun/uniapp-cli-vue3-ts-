
---

# UniApp Vue3 TypeScript 企业级项目模板

这是一个基于 **Vue3 (Setup)** + **TypeScript** + **Vite** + **Pinia** 构建的 UniApp 跨平台高性能开发模板。

## 🚀 技术栈说明

*   **框架**: [UniApp](https://uniapp.dcloud.net.cn/) (Vue3 3.4+)
*   **开发语言**: TypeScript (4.9+)
*   **构建工具**: Vite 5.2+
*   **状态管理**: Pinia 3.0+
*   **样式处理**: SCSS / Sass
*   **类型检查**: vue-tsc
*   **国际化**: vue-i18n

## ✨ 核心特性

### 1. 沉浸式自定义导航栏 (`CustomHeader`)
针对各平台机型深度适配的通用导航栏组件：
*   **全平台适配**：自动计算状态栏高度（StatusBar）及微信小程序胶囊按钮（Menu Button）位置。
*   **动态占位**：内置自动占位机制，防止内容钻入导航栏下方，并支持插槽高度动态感应。
*   **扩展能力**：支持中间标题、左侧返回、右侧操作按钮及下方扩展区域插槽（Content Slot）。

### 2. 多维度主题切换方案
支持 **明亮 (Light)**、**暗黑 (Dark)** 及 **跟随系统 (Auto)** 三种模式：
*   **性能优先**：采用 CSS 变量 (`--bg-color`) 驱动，切换过程无闪烁，支持平滑过渡动画。
*   **响应式设计**：配合自定义组合式函数 `useTheme`，一键实现全页面 UI 联动。

### 3. 规范化 TypeScript 支持
*   严格的 Props 类型定义。
*   全局组件类型声明（支持 Volar 代码提示）。
*   网络请求响应体模型化。

---

## 📦 项目结构规范

```text
├── src/
│   ├── components/         # 遵循 easycom 规范的全局组件
│   │   └── CustomHeader/   # 自定义导航栏组件
│   ├── composables/        # 逻辑提取（useTheme, useRequest 等）
│   ├── pages/              # 页面业务逻辑
│   ├── static/             # 静态资源（图片、字体）
│   ├── styles/             # 全局 SCSS 变量与主题定义
│   ├── utils/              # 工具函数与网络请求封装
│   ├── App.vue             # 应用配置
│   ├── main.ts             # 入口文件
│   └── pages.json          # 页面路由与全局配置
├── package.json            # 依赖管理
└── tsconfig.json           # TS 配置
```

---

## 🌐 网络请求封装 (`utils/http.ts`)

模板建议采用 Promise 风格封装 `uni.request`，并结合 TypeScript 泛型。

```typescript
/**
 * 网络请求封装示例
 */
const BASE_URL = 'https://api.yourdomain.com';

interface ApiResponse<T = any> {
  code: number;
  data: T;
  message: string;
}

export const http = <T>(options: UniApp.RequestOptions): Promise<T> => {
  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      url: BASE_URL + options.url,
      header: {
        ...options.header,
        'Authorization': uni.getStorageSync('token') || ''
      },
      success: (res) => {
        const data = res.data as ApiResponse<T>;
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(data.data);
        } else {
          uni.showToast({ title: data.message || '请求失败', icon: 'none' });
          reject(data);
        }
      },
      fail: (err) => {
        uni.showToast({ title: '网络异常', icon: 'none' });
        reject(err);
      }
    });
  });
};
```

---

## 🛠️ 常用开发命令

```bash
# 安装依赖
npm install

# 运行 H5 预览
npm run dev:h5

# 运行 微信小程序 预览
npm run dev:mp-weixin

# 运行 App (HarmonyOS/Android/iOS)
npm run dev:mp-harmony
npm run dev:custom app

# 执行类型检查
npm run type-check

# 构建 H5 生产版本
npm run build:h5

# 构建 微信小程序 生产版本
npm run build:mp-weixin
```

---

## 📝 开发注意事项

1.  **全局自定义导航栏**：已在 `pages.json` 的 `globalStyle` 中设置 `"navigationStyle": "custom"`。
2.  **主题切换**：修改主题变量请前往 `src/styles/theme.scss`。
3.  **组件引用**：符合 easycom 规范的组件（如 `CustomHeader`）无需 `import` 即可直接在模板中使用。
4.  **环境配置**：可以通过 `cross-env` 在 `package.json` 的 `scripts` 中自定义不同环境的 `BASE_URL`。

---