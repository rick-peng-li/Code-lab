# 代码实验室 (Code Laboratory)

这是一个简单而美观的前端代码实验室项目，允许用户编写、运行和格式化 JavaScript 代码。

## 功能特性

- **代码编辑**：支持实时编写 JavaScript 代码，带有简洁的编辑器界面。
- **运行代码**：点击“运行”按钮即可在浏览器沙箱中执行代码，并在右侧控制台实时输出结果。
- **格式化代码**：集成 `js-beautify`，点击“格式化”按钮自动美化代码格式，提升可读性。
- **重置**：一键清空编辑器、控制台输出和调试信息，快速开始新实验。
- **调试信息**：显示代码执行时间，帮助分析代码性能。
- **响应式设计**：完美兼容 PC 和移动端设备，随时随地编写代码。

## 技术栈

- **前端框架**: React + TypeScript
- **构建工具**: Vite
- **样式库**: Tailwind CSS
- **代码格式化**: js-beautify
- **部署**: Docker

## 快速开始

您可以选择使用 Docker 快速启动，或者在本地使用 npm 进行开发。

### 方式一：使用 Docker 启动（推荐）

请确保您的系统已安装 Docker 和 Docker Compose。

在项目根目录下执行以下命令：

```bash
docker-compose up -d --build
```

### 方式二：本地 npm 启动

请确保您的系统已安装 Node.js。

1. 进入前端目录：
   ```bash
   cd frontend
   ```

2. 安装依赖：
   ```bash
   npm install
   ```

3. 启动开发服务器：
   ```bash
   npm run dev
   ```

无论使用哪种方式启动，项目都将运行在 **3000** 端口。

启动成功后，请在浏览器中访问：

http://localhost:3000

## 项目结构

- `frontend/`：前端项目源码
  - `src/pages/index.tsx`：核心页面逻辑，包含编辑器、控制台和调试面板的实现。
  - `src/index.css`：全局样式及 Tailwind CSS 配置。
- `docker-compose.yml`：Docker 编排文件。
- `Dockerfile`：前端构建及 Nginx 部署配置。
