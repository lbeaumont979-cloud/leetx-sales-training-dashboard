# Leetx销售校招生培养管理看板

这是一个可部署到 GitHub Pages 的静态前端项目，用于管理 7 名销售校招生的培养任务、状态更新和管理员对比。

## 已配置账号

统一密码：`leetx`

学生账号：

- `陆毅` 或 `luyi`
- `何程` 或 `hecheng`
- `徐强` 或 `xuqiang`
- `范增龙` 或 `fanzenglong`
- `叶文俊` 或 `yewenjun`
- `迟宏瑞` 或 `chihongrui`
- `李豫扬` 或 `liyuyang`

管理员账号：

- `admin`

## 当前功能

- 学生登录后查看自己的本阶段任务、长期任务、新发布任务。
- 学生可更新任务状态、完成进度、每日/每周说明和卡点。
- 管理员可发布任务给指定人员、多人或全部销售。
- 管理员可查看所有人的完成情况、待确认、卡点、最近更新。
- 管理员可选择两个人做进度完成情况对比。
- 任务可填写钉钉文档模板链接，学生端可跳转打开。
- 内置 31 个 Sheet 的模板路径图。
- 支持导出/导入 JSON，便于在没有后端的阶段临时同步数据。

## GitHub Pages 部署方式

1. 在 GitHub 新建仓库，例如 `leetx-sales-training-dashboard`。
2. 把本目录下所有文件上传到仓库根目录。
3. 进入仓库 `Settings` -> `Pages`。
4. Source 选择 `Deploy from a branch`。
5. Branch 选择 `main`，目录选择 `/root`。
6. 保存后等待 GitHub Pages 生成访问链接。

## 重要说明：GitHub Pages 的限制

当前项目是静态网页版本，数据保存在每个人浏览器的 `localStorage` 里。

这意味着：

- 学生A在自己电脑上更新的状态，不会自动同步到管理员电脑。
- 管理员发布的新任务，也不会自动推送到所有学生浏览器。
- 静态网页里写账号密码不是真正安全的登录，只适合演示和内部低风险原型。

为了过渡，页面提供了 JSON 导入/导出。正式上线建议接入以下任一数据方案：

- Supabase：推荐，适合快速做真实账号、权限和进度表。
- Firebase：也适合前端项目快速接入。
- 企业内部表单/接口：如果公司有内网系统或钉钉低代码，可以作为数据源。
- GitHub Actions + 后端代理：不建议把 GitHub Token 放在前端页面里。

## 建议的数据表

后续接数据库时，可以保留当前前端结构，替换 `assets/app.js` 里的本地存储逻辑。

建议表：

- `users`: 学生和管理员账号。
- `tasks`: 管理员发布的任务。
- `task_assignees`: 任务分配给哪些人。
- `task_updates`: 每个人对每个任务的状态更新。
- `template_links`: 钉钉文档模板链接与 Sheet 的映射。

## 文件结构

```text
.
├── index.html
├── assets
│   ├── app.js
│   └── styles.css
├── .nojekyll
└── README.md
```

