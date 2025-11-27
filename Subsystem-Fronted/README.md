# 智慧学习平台 - 前端项目

## 项目简介

这是一个基于 Vue 3 + TypeScript + Element Plus 的智慧学习平台前端项目，提供完整的教学管理和学习功能。

## 技术栈

- **框架**: Vue 3 + TypeScript
- **UI 组件库**: Element Plus
- **状态管理**: Pinia
- **路由**: Vue Router 4
- **HTTP 客户端**: Axios
- **图表可视化**: ECharts, Chart.js
- **构建工具**: Vite

## 功能模块

### 学生端功能
- 📊 **学习概览 Dashboard**：个人学习进度、成绩趋势、任务完成情况可视化
- 🤖 **AI 个性化学习建议**：基于成绩、任务完成情况和学习行为分析的个性化建议
- 📈 **能力图谱可视化**：雷达图展示学生能力模型
- 📚 **全局知识图谱**：跨课程的知识点学习导航图（不以课程为单位）
- 📖 **课程学习**：课程列表、课程详情、资源学习
- ✅ **任务管理**：作业、实验、报告的查看和提交
- 📝 **课堂测试**：在线测验和答题
- 📊 **成绩分析**：个人成绩分析和可视化

### 教师端功能
- 📊 **教师控制台**：课程管理、学生管理
- 📚 **知识图谱管理**：创建和管理课程知识图谱
- 📝 **题库与组卷**：题目管理和试卷创建
- ✅ **任务管理**：作业和报告任务的创建与管理
- 📊 **成绩分析**：班级成绩统计和分析
- 🤖 **AI 评分**：自动评分和批改功能

## 项目结构

```
src/
├── api/              # API 接口定义
├── assets/           # 静态资源
├── components/       # 公共组件
│   ├── course/       # 课程相关组件
│   ├── student/      # 学生相关组件
│   ├── knowledge-graph/  # 知识图谱组件
│   ├── grade/        # 成绩相关组件
│   ├── quiz/         # 测验相关组件
│   └── ...
├── config/           # 配置文件
├── router/           # 路由配置
├── services/         # API 服务层
├── stores/           # Pinia 状态管理
├── types/            # TypeScript 类型定义
└── views/            # 页面视图
```

## 安装与运行

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

前端将在 `http://localhost:5173` 启动。

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist/` 目录。

### 类型检查

```bash
npm run type-check
```

## 配置后端 API 地址

前端默认使用 `http://localhost:8080/api` 作为后端 API 地址。

如需修改，请在项目根目录创建 `.env` 文件：

```env
VITE_API_BASE_URL=http://your-backend-url:port/api
```

例如：
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

## API 接口说明

### 学生端接口

- **Dashboard 数据**: `GET /api/student/:studentId/dashboard`
- **学习进度**: `GET /api/student/:studentId/dashboard/learning-progress`
- **成绩趋势**: `GET /api/student/:studentId/dashboard/grade-trend?days=30`
- **任务完成情况**: `GET /api/student/:studentId/dashboard/task-completion`
- **AI 学习建议**: `GET /api/student/:studentId/dashboard/ai-recommendations`
- **能力图谱**: `GET /api/student/:studentId/dashboard/ability-map?courseId=xxx`
- **全局知识图谱**: `GET /api/student/:studentId/knowledge-graph`

详细的接口定义和数据格式请参考：
- `全局知识图谱功能说明.md` - 知识图谱相关接口
- `AI个性化推荐功能说明.md` - AI 推荐相关接口
- `知识图谱功能说明.md` - 知识图谱功能说明

## 功能文档

- `全局知识图谱功能说明.md` - 全局知识图谱功能详细说明
- `AI个性化推荐功能说明.md` - AI 个性化推荐功能详细说明
- `知识图谱功能说明.md` - 知识图谱功能说明

## 开发规范

### 代码规范

- 使用 TypeScript 进行类型检查
- 遵循 Vue 3 Composition API 规范
- 使用 ESLint 进行代码检查

### 代码检查

```bash
npm run lint
```

### 代码格式化

```bash
npm run format
```

## 测试

### 单元测试

```bash
npm run test:unit
```

### E2E 测试

```bash
npm run test:e2e
```

## 注意事项

1. **所有数据都通过 API 调用获取**：前端代码不包含硬编码数据
2. **需要后端服务支持**：确保后端 API 服务已启动并可访问
3. **认证机制**：前端使用 JWT Token 进行身份认证，Token 存储在 localStorage 中
4. **跨域配置**：如果前后端在不同端口，需要后端配置 CORS

## 浏览器支持

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

## 许可证

私有项目

