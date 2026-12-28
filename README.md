# AFEE · 张海涛的作品集

首页及简历由 React、TypeScript 和 Vite 构建。三个案例保留产品演示和交互原型，手机阅读时仅在关键设计决策下方显示短说明。

## 本地运行

```sh
npm ci
npm run dev
```

修改后执行 `npm run lint` 和 `npm run perf:check`。后者会重新检查类型、构建并核对资源体积。仅构建可执行 `npm run build`。

## 发布静态网站

构建后打开 `dist/index.html` 即可预览。上传 GitHub Pages 时，将 **dist 内的文件和文件夹** 放入发布目录，保持 `index.html`、`assets/`、`cases/` 和根目录校验文件的相对位置。首页和详情使用相对路径，可部署在仓库子目录。避免将开发工程、旧素材或审计文件一起发布。

## 修改入口

- `src/App.tsx` 维护首页、简介、项目顺序、简历和联系方式。
- `src/index.css` 控制首页、简历、打印与移动端样式。
- `src/Vortex.tsx` 控制悬停、轻触和滚动，蓝色棱镜从机械臂移动到字形曲线，再落到项目标题旁。`src/Optics.ts` 绘制折射面、绽放光纹与飞行尾迹。个人简介采用 [MotionSites 的 Energy Fibres](https://github.com/Motionsites-AI/claude-skill/blob/main/plugins/motionsites-web-builder/skills/cinematic-scroll-websites/references/prompts/energy-fibres.md) 的滚动分段、停留阅读和光纤形变思路。三段经历均可点选。视口高度不足或系统设置为减少动态效果时，简介按普通文档滚动。
- `static/cases/` 中的 `wukong`、`adesign` 和 `pocket` 分别存放三个案例。三个详情页共享 `static/cases/reader.css`。发布时保留样式表、各自的 `index.html` 及同目录的 `media/`。演示版删除了显式下载、源码复制与导出入口。公开网页仍会向访客传输预览所需的文件，请勿放入保密材料。
- Vite 从 `static/` 复制发布资源。原 `public/` 里的旧案例和其他历史素材不进入本版构建。
