# 性能验收报告

> 验收日期：2026-07-20  
> 环境：本地 Vite production preview，Lighthouse 13.4.0；移动端使用 Lighthouse 默认模拟网络，桌面使用 desktop preset。

## 最终结果

| 指标 | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | **85** | **99** |
| Accessibility | **100** | **100** |
| Best Practices | **100** | **100** |
| SEO | **100** | **100** |
| FCP | 2.3 s | 0.5 s |
| LCP | 3.9 s | 0.8 s |
| CLS | 0 | 0 |
| TBT | 0 ms | 0 ms |
| Speed Index | 2.4 s | 0.5 s |
| 初始传输 | 1,131 KiB / 14 requests | 2,936 KiB / 15 requests |

原始报告：

- `review/lighthouse-home-mobile-final.json`
- `review/lighthouse-home-desktop-final.json`

Lighthouse CLI 在 trace insight 阶段输出 `LanternError: NO_LCP` 警告，但 JSON 报告正常生成，LCP 审计和四类分数均有真实结果。最终分数来自上述 JSON，没有手工补值。

## 已完成优化

- 删除首页对约 6 MB 作品集总长图的回退引用，避免首屏无条件进入构建和网络链路。
- 头像精灵图由约 1.4 MB PNG 转为 158 KB AVIF；悟空封面转为 56 KB AVIF。
- 第二轮播装饰图由远程大图替换为本地 23 KB / 52 KB AVIF，并且仅在轮播激活时设置 `src`。
- 第二轮播视频使用 `preload="none"`，只在对应轮播激活时加载和播放。
- 第二屏横图通过 `IntersectionObserver` 延迟到接近视口后加载，保留双排循环效果。
- 非首屏案例图使用 lazy loading；核心产品图可放大查看，不在首页预载全部案例长图。
- AR 三屏素材压缩为约 706 KB JPG，减少原始大图进入首屏案例的成本。
- Kanit 与 Instrument Serif 的拉丁子集改为本地 WOFF2，总计约 116 KB，取消 Google Fonts 跨域依赖；移动端 Performance 从同构建前一轮的 63 提升到 85。
- 滚动与指针监听使用 passive listener 和 `requestAnimationFrame` 节流；当前项目没有 GSAP、Three.js 或 WebGL 渲染循环。
- 动效保留 `prefers-reduced-motion` 降级，首屏没有高码率自动播放视频。

## 构建体积

- 主 JS：403.29 kB，gzip 127.28 kB。
- 主 CSS：134.75 kB，gzip 26.66 kB。
- `dist/` 总体积约 47 MB，主要来自按路由使用的案例长图和独立数字孪生页面。
- 最大案例资源：悟空长图 4.93 MB、数字孪生长图 4.19 MB、B 端图标库 2.59 MB、组件体系 2.51 MB。

## 剩余风险

1. 移动端 LCP 仍为 3.9 s，主要受单一 React bundle、首屏字体字重数量和本地模拟网络影响；TBT 为 0 ms，当前并非主线程阻塞问题。
2. Hash 路由仍共用一个 JS bundle，无法像独立路由那样按案例拆包；进一步优化需要路由级 code splitting，超出本轮定点修复范围。
3. 部分案例仍依赖 2–5 MB 长图。已避免首页预载并提供结构化前两屏/放大查看，但彻底解决需重新导出分段产品截图。
4. 桌面初始传输高于移动端，原因是桌面视口更早触发第二屏横图的接近视口加载；不会阻塞首屏交互。
