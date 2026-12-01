# AI Agent 架构师作品集

杨楷的 AI Agent 架构师项目作品集：企业级电商智能体平台 BM 的六张架构图与项目拆解。

## 本地预览

```bash
python3 -m http.server 8089
# 浏览器打开 http://127.0.0.1:8089
```

## 目录结构

```
index.html                  单页作品集（含目录、六张图、项目介绍）
assets/css/style.css        样式（本地）
assets/js/main.js           交互：目录高亮 / 懒加载 / 灯箱 / 全屏（本地）
assets/img/full/*.svg       六张高清矢量架构图
assets/img/preview/*.webp   六张 WebP 预览图（懒加载）
assets/brand/*.svg          合作标识（本地绘制）
tools/gen_diagrams.py       架构图生成脚本（可选，仅维护时用）
```

## 设计约束

- 纯静态：不依赖 localhost、后端 API、数据库、登录系统或大模型服务。
- 资源本地化：不引用任何境外 CDN；字体使用系统字体栈。
- 子路径兼容：所有资源均为相对路径，可直接部署在 GitHub Pages 仓库子路径下。
- 图片策略：WebP 预览图先加载，点击后切换 SVG 高清原图，支持全屏查看。
- 响应式：手机端目录折叠为按钮，桌面端为横向目录条。

## 公开范围

本仓库只包含可公开展示的项目能力描述与架构示意图，不含公司源码、内部文档原文、Token、API Key、客户数据或环境变量。
