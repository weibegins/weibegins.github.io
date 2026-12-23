# WeiBegins · 王伟的个人主页

[在线简历](https://weibegins.github.io/) · [项目经历](https://weibegins.github.io/#projects) · [PDF 简历](./Wang-Wei.pdf)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./night.png">
  <img src="./day.png" alt="湖畔的像素画，开发者和猫坐在山坡上，远处是雪山和森林">
</picture>

我是王伟，一名常驻山西太原的全栈开发工程师。这里记录了我的工作经历、教育背景和技术栈，也收录了我参与的智慧园区、智慧环保、智慧城市项目和个人作品。

个人项目[家庭记账](https://weibegins.github.io/#family-ledger)支持微信小程序、鸿蒙应用和 [Web 端](https://bywei.pages.dev/)。项目卡片提供小程序演示视频和功能总览图。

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

网页内容和 PDF 需要分别更新。可以用浏览器的打印功能将主页另存为 PDF，检查排版后替换 `Wang-Wei.pdf`。打印时会列出全部项目，不受当前筛选条件影响。
