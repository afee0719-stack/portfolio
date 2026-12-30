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
- `src/Vortex.tsx` 处理标题与 F 键的互动，`src/Optics.ts` 绘制光纹。右下角的悬浮页码与顶部导航共用滚动位置，点击进入下一部分，到联系区后点击回到顶部。设备光效遵循系统的减弱动态效果设置。简介使用制造业工作场景概念图，配合多端设计、产品验证及设计规范说明。图中界面仅用于示意。项目卡直达案例，界面预览可切换七个状态。图像分层保存在 `src/assets/showcase/`。
- `static/cases/` 中的 `wukong`、`adesign` 和 `pocket` 分别存放三个案例。三个详情页共享 `static/cases/reader.css`。发布时保留样式表、各自的 `index.html` 及同目录的 `media/`。演示版删除了显式下载、源码复制与导出入口。公开网页仍会向访客传输预览所需的文件，请勿放入保密材料。
- Vite 从 `static/` 复制发布资源。原 `public/` 里的旧案例和其他历史素材不进入本版构建。
