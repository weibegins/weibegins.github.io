# WeiBegins · 王伟的个人主页

[在线简历](https://weibegins.github.io/) · [项目经历](https://weibegins.github.io/#projects) · [PDF 简历](./Wang-Wei.pdf)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./night.png">
  <img src="./day.png" alt="湖畔的像素画，开发者和猫坐在山坡上，远处是雪山和森林">
</picture>

我是王伟，常驻山西太原的全栈开发工程师。在罗克佳华，我从研发工程师成长为研发经理，曾带领 13 名前端工程师和 1 名 GIS 工程师，目前专注于全栈开发。

- [AI微精灵](https://agent.rkiot.com/)是企业智能体平台。我参与智能体定制、组织知识库和 MCP 工具接入，开发了数据集审批、任务推送选人和智能体用量分析等功能。[项目经历](https://weibegins.github.io/#ai-agent)
- [清徐智慧园区](https://weibegins.github.io/#qingxu)已上线，服务园区内多家企业。我用 Vue 3、Go 和 MySQL 开发了特殊作业、双重预防机制、承包商管理和组织架构管理四个模块。
- [家庭记账](https://weibegins.github.io/#family-ledger)是我从 2026 年 8 月开始独立开发的家庭共享账本。原生微信小程序、鸿蒙原生应用和 [React Web 端](https://bywei.pages.dev/)均已上线，支持微信图片识别和多人协作。

## 本地预览

本站使用原生 HTML、CSS 和 JavaScript 编写，无需安装项目依赖或构建。用浏览器直接打开 [index.html](./index.html) 即可预览，也可以在仓库根目录用 Python 3 启动本地服务。

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

访问 [http://127.0.0.1:8000/](http://127.0.0.1:8000/)，按 `Ctrl+C` 停止服务。

## 更新主页

| 文件 | 内容 |
| --- | --- |
| [index.html](./index.html) | 个人介绍、工作和教育经历、项目卡片、技术栈与联系方式 |
| [resume.css](./resume.css) | 日夜主题、响应式布局和 A4 打印样式 |
| [resume.js](./resume.js) | 主题切换与记忆、移动端菜单、导航高亮、项目筛选、视频播放和联系方式复制 |
| [assets/family-ledger/](./assets/family-ledger/) | 家庭记账的封面、功能总览图和演示视频 |
| [Wang-Wei.pdf](./Wang-Wei.pdf) | 首页「下载简历」按钮提供的独立文件 |

新增项目时，在 `index.html` 的 `.projects` 容器中复制一张同类卡片。个人项目使用 `data-kind="personal"`，企业项目使用 `data-kind="enterprise"`，开源项目使用 `data-kind="opensource"`。企业和开源项目封面分别取自 `work.png` 和 `projects.png`。默认显示左侧图，给 `.cover` 加上 `center` 或 `right` 可选择中间或右侧图。

网页和打印版共用 `index.html` 的正文。更新后用 Chrome 打印主页，选择 A4、100% 缩放，关闭浏览器自带的页眉和页脚。打印样式会显示全部项目，不受筛选和夜间模式影响。

检查第一页的工作经历、技术能力和教育背景，第二页的企业项目、个人作品和开源项目。确认 PDF 中的中文可搜索，联系方式、演示视频和项目链接指向公开地址，再替换仓库根目录的 `Wang-Wei.pdf`。下载按钮直接提供该文件。
