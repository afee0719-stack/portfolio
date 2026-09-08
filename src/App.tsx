import { type ReactNode, lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bot,
  Box,
  Brush,
  Check,
  ChevronRight,
  Cpu,
  Image as ImageIcon,
  Layers3,
  LayoutGrid,
  Library,
  Menu,
  MessageCircle,
  Palette,
  PenTool,
  Printer,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  WandSparkles,
  Workflow,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import {
  motion,
  useReducedMotion,
} from 'framer-motion'
import awardAiToolsThird from './assets/awards/ai-tools-third.jpg'
import awardEsgGold2025 from './assets/awards/esg-gold-2025.jpg'
import awardEsgSilver2026 from './assets/awards/esg-silver-2026.jpg'
import awardGoldenIdea from './assets/awards/golden-idea.jpg'
import awardIfusionFirst from './assets/awards/ifusion-first.jpg'
import awardShenzhenFiveSmall from './assets/awards/shenzhen-five-small.jpg'
import awardSmartInnovation from './assets/awards/smart-innovation.jpg'
import awardSupervisorTraining from './assets/awards/supervisor-training.jpg'
import bIconLibraryCase from './assets/optimized/b-icon-library-case.jpg'
import enterpriseComponentSystemCase from './assets/optimized/enterprise-component-system-case.jpg'
import aboutMoon from './assets/optimized/about-moon.png'
import aboutObject from './assets/optimized/about-object.png'
import aboutLego from './assets/optimized/about-lego.png'
import aboutGroup from './assets/optimized/about-group.png'
import showcase01 from './assets/second-screen/showcase-01.jpg'
import showcase02 from './assets/second-screen/showcase-02.jpg'
import showcase03 from './assets/second-screen/showcase-03.jpg'
import showcase04 from './assets/second-screen/showcase-04.jpg'
import showcase05 from './assets/second-screen/showcase-05.jpg'
import showcase06 from './assets/second-screen/showcase-06.jpg'
import showcase07 from './assets/second-screen/showcase-07.jpg'
import showcase08 from './assets/second-screen/showcase-08.jpg'
import wukongArScreens from './assets/optimized/wukong-ar-screens.jpg'
import wukongCaseLong from './assets/optimized/wukong-case-long.jpg'
import wukongCover from './assets/optimized/wukong-cover.avif'
import wechatQr from './assets/wechat-qr.jpg'
import xiaomiCockpitCase from './assets/optimized/xiaomi-cockpit-case.jpg'
import adesignPreview from './assets/previews/adesign-preview.avif'
import bIconLibraryPreview from './assets/previews/b-icon-library-preview.avif'
import enterpriseComponentsPreview from './assets/previews/enterprise-components-preview.avif'
import wukongArPreview from './assets/previews/wukong-ar-preview.avif'
import xiaomiCockpitPreview from './assets/previews/xiaomi-cockpit-preview.avif'
import heroDashboardCinematic from './assets/optimized/hero-dashboard-cinematic.avif'
import heroFactoryCinematic from './assets/optimized/hero-factory-cinematic.avif'
import heroStarsCinematic from './assets/optimized/hero-stars-cinematic.avif'
import visionProHardware from './assets/optimized/vision-pro-hardware.jpg'

const WukongVisionCase = lazy(() => import('./WukongVisionCase'))

const showcaseImages = [showcase01, showcase02, showcase03, showcase04, showcase05, showcase06, showcase07, showcase08] as const

const sereneAssets = {
  video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4',
}

const neuralEase = [0.16, 1, 0.3, 1] as const
const enterpriseAssetLibraryUrl = `${import.meta.env.BASE_URL}enterprise-visual-assets/index.html`
const digitalTwinPrototypeUrl = `${import.meta.env.BASE_URL}digital-twin/index.html`
const heroCinematicAssets = {
  stars: heroStarsCinematic,
  factory: heroFactoryCinematic,
  dashboard: heroDashboardCinematic,
}

const decorImages = {
  moon: aboutMoon,
  object: aboutObject,
  lego: aboutLego,
  group: aboutGroup,
}

const portfolioLinks = [
  ['Work', 'Work', '#projects'],
  ['Leadership', 'Lead', '#leadership'],
  ['About', 'About', '#about'],
  ['Resume', 'CV', '#resume'],
  ['Contact', 'Contact', '#contact'],
] as const

function PortfolioNavigation({
  className = '',
  inlineOnMobile = false,
  onContact,
}: {
  className?: string
  inlineOnMobile?: boolean
  onContact?: () => void
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <nav className={`portfolio-nav ${open ? 'is-open' : ''} ${inlineOnMobile ? 'is-inline-mobile' : ''} ${className}`} aria-label="Primary navigation">
      <a className="portfolio-nav-brand" href="#hero" onClick={() => setOpen(false)}>AFEE</a>
      {!inlineOnMobile && (
        <button
          className="portfolio-menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      )}
      <div className="portfolio-nav-links">
        {portfolioLinks.map(([label, compactLabel, href]) => (
          <a href={href} onClick={() => setOpen(false)} key={href}>
            <span className="nav-label-full">{label}</span>
            <span className="nav-label-compact">{compactLabel}</span>
          </a>
        ))}
      </div>
      {inlineOnMobile && (
        <button
          className="portfolio-contact-toggle"
          type="button"
          aria-label="联系我"
          title="联系我"
          onClick={onContact}
        >
          <MessageCircle size={18} strokeWidth={2.2} />
        </button>
      )}
    </nav>
  )
}

function SubtleAmbientMotion() {
  return (
    <div className="subtle-ambient-motion" aria-hidden="true">
      <i />
      <i />
      <span />
    </div>
  )
}

function CaseRouteNavigation({
  className,
  label,
  backHref = '#projects',
  backLabel = '全部项目',
}: {
  className: string
  label: string
  backHref?: string
  backLabel?: string
}) {
  const [showQr, setShowQr] = useState(false)

  return (
    <>
      <nav className={`${className} case-route-nav`} aria-label={`${label} 页面导航`}>
        <a className="case-route-brand" href="#hero">AFEE</a>
        <span className="case-route-label">{label}</span>
        <div className="case-route-actions">
          <a href={backHref}><ArrowLeft size={15} />{backLabel}</a>
          <button type="button" onClick={() => setShowQr(true)}>
            <MessageCircle size={15} />联系我
          </button>
        </div>
      </nav>
      <ContactQrModal open={showQr} onClose={() => setShowQr(false)} />
    </>
  )
}

type FadeInProps = {
  children: ReactNode
  delay?: number
  duration?: number
  x?: number
  y?: number
  className?: string
}

function FadeIn({ children, delay = 0, duration = 0.7, x = 0, y = 30, className }: FadeInProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay: reduceMotion ? 0 : delay, duration: reduceMotion ? 0 : duration, ease: neuralEase }}
    >
      {children}
    </motion.div>
  )
}

function HeroBackgroundVideo() {
  const [shouldLoad, setShouldLoad] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection

    if (reducedMotion.matches || connection?.saveData) return undefined

    let timer = 0
    let idleId = 0
    const startLoading = () => setShouldLoad(true)
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }

    if (idleWindow.requestIdleCallback) {
      idleId = idleWindow.requestIdleCallback(startLoading, { timeout: 1600 })
    } else {
      timer = window.setTimeout(startLoading, 700)
    }

    return () => {
      if (timer) window.clearTimeout(timer)
      if (idleId) idleWindow.cancelIdleCallback?.(idleId)
    }
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !shouldLoad) return
    let visible = video.getBoundingClientRect().bottom > 0
    const updatePlayback = () => {
      if (visible && !document.hidden) {
        void video.play().catch(() => { /* Keep the static fallback when autoplay is unavailable. */ })
      } else video.pause()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updatePlayback()
    }, { threshold: 0.01 })
    observer.observe(video)
    document.addEventListener('visibilitychange', updatePlayback)
    updatePlayback()
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', updatePlayback)
      video.pause()
    }
  }, [shouldLoad])

  if (!shouldLoad) return null

  return (
    <video
      ref={videoRef}
      className={`serene-video ${isReady ? 'is-ready' : ''}`}
      src={sereneAssets.video}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      tabIndex={-1}
      aria-hidden="true"
      disablePictureInPicture
      onCanPlay={() => setIsReady(true)}
    />
  )
}

function LiveProjectButton({ href = '#contact', label = 'Live Project' }: { href?: string; label?: string }) {
  return (
    <a className="live-button" href={href}>
      {label}
    </a>
  )
}

function HeroCinematicBackdrop() {
  return (
    <div className="hero-cinematic-backdrop" aria-hidden="true">
      <img className="hero-cinematic-stars" src={heroCinematicAssets.stars} alt="" fetchPriority="high" />
      <img className="hero-cinematic-factory" src={heroCinematicAssets.factory} alt="" fetchPriority="high" />
      <div className="hero-cinematic-dashboard">
        <img src={heroCinematicAssets.dashboard} alt="" loading="eager" decoding="async" />
      </div>
      <span className="hero-cinematic-diagonal" />
    </div>
  )
}

function HomeHero() {
  const [showQr, setShowQr] = useState(false)
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="home-carousel home-single-hero hero-refined"
      id="hero"
      aria-label="Afee portfolio introduction"
    >
      <div className="hero-sticky-stage">
        <HeroBackgroundVideo />
        <HeroCinematicBackdrop />
        <div className="serene-overlay" aria-hidden="true" />
        <SubtleAmbientMotion />

        <motion.header
          className="serene-nav"
          initial={reduceMotion ? false : { opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: neuralEase }}
        >
          <PortfolioNavigation className="serene-portfolio-nav" inlineOnMobile onContact={() => setShowQr(true)} />
        </motion.header>

        <motion.div
          className="serene-content"
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.95, ease: neuralEase }}
        >
          <p className="serene-eyebrow">AFEE / MULTI-PLATFORM EXPERIENCE DESIGN</p>
          <h1 className="afee-display-title" aria-label="多端多场景体验设计">
            <span className="afee-title-context">多端<span className="afee-title-divider" aria-hidden="true" />多场景</span>
            <span className="afee-title-main"><span>体验</span><span>设计</span></span>
          </h1>
          <div className="serene-content-meta">
            <p className="serene-value">把复杂企业系统，设计成可理解、可执行、可规模化的产品体验。</p>
            <div className="serene-tags" aria-label="Core capabilities">
              <span>B端复杂系统</span>
              <span>Design System</span>
              <span>AI 体验</span>
              <span>跨端协同</span>
            </div>
          </div>
        </motion.div>

        <motion.aside
          className="serene-quote liquid-glass"
          initial={reduceMotion ? false : { opacity: 0, y: 34, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.58, duration: 1, ease: neuralEase }}
        >
          <div className="serene-proof-list" aria-label="Career summary">
            <p><strong>2016-2021</strong><span>部队机关文书及创业</span></p>
            <p><strong>2021 — NOW</strong><span>企业产品设计与管理</span></p>
          </div>
          <div className="serene-actions">
            <a href="#projects">查看核心案例 <ArrowRight size={16} /></a>
            <a href="#resume">查看网页版简历</a>
          </div>
        </motion.aside>
      </div>
      <ContactQrModal open={showQr} onClose={() => setShowQr(false)} />
    </section>
  )
}

function MarqueeRow({ images, direction }: { images: string[]; direction: 'left' | 'right' }) {
  const repeated = [...images, ...images, ...images]

  return (
    <div className={`marquee-row ${direction === 'right' ? 'move-right' : 'move-left'}`}>
      <div className="marquee-track">
        {repeated.map((src, index) => (
          <img
            className="marquee-tile"
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            key={`${src}-${index}`}
          />
        ))}
      </div>
    </div>
  )
}

function MarqueeSection() {
  const topRow = showcaseImages.slice(0, 4)
  const bottomRow = showcaseImages.slice(4, 8)

  return (
    <div className="marquee-section">
      <MarqueeRow images={topRow} direction="right" />
      <MarqueeRow images={bottomRow} direction="left" />
    </div>
  )
}

function ProofStrip() {
  const proofItems = [
    ['01', '复杂系统体验', '把分散任务与多角色协作整理为可执行工作流'],
    ['02', '设计系统治理', '从设计原则、组件到页面模板建立复用基线'],
    ['03', '工业数字化', '覆盖 AR 巡检、数字孪生与企业运营场景'],
    ['04', 'AI 辅助工作流', '关注生成、审核、资产管理与人工控制节点'],
  ] as const

  return (
    <section className="proof-section" aria-labelledby="proof-title">
      <div className="proof-heading">
        <span>PROOF / 01</span>
        <h2 id="proof-title"><span>从视觉表达</span><span>走向企业产品<wbr />与设计治理</span></h2>
        <p>用工作流、系统规则和跨职能协作解决复杂业务问题，而不只完成界面包装。</p>
      </div>
      <div className="proof-grid">
        {proofItems.map(([number, title, description]) => (
          <article key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <MarqueeSection />
    </section>
  )
}

const careerTimeline = [
  {
    period: '2016.3 – 2016.5',
    org: '信阳润氏电商有限公司',
    role: '美工',
    tasks: ['产品精修与版式设计', '产品形象包装与卖点提炼', '店铺主图与详情页设计优化', '宣传海报、画册等物料支持'],
  },
  {
    period: '2016.9 – 2020.9',
    org: '中华人民共和国73123部队',
    role: '机关文书 / 副班长',
    tasks: ['文书命令传达与行动方案辅助', '行政、党建事务沟通与会议记录', '档案、兵器室与部门资产管理'],
  },
  {
    period: '2021.6 – 至今',
    org: '富士康集团A事业群 IT',
    role: 'UI设计主管',
    tasks: ['负责制造业 IT 产品体验与项目推进', '承担方案评审与设计规范建设', '协同跨职能团队覆盖研究、交互与视觉流程', '沉淀组件、模板与设计审查机制'],
  },
] as const

function AboutSection() {
  const profileItems = [
    ['学校 / 专业', '郑州大学 / 视觉传达专业'],
    ['个人定位', '专注于企业级平台、AI工作流与智能交互体验设计，能力涵盖可视化呈现、企业平台、AI产品、XR交互、数字孪生。'],
    ['联系方式', '17759153261'],
    ['邮箱', 'afee0719@gmail.com'],
  ]
  return (
    <section className="about-section-jack" id="about">
      <SubtleAmbientMotion />
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="about-decor decor-moon">
        <img src={decorImages.moon} alt="" loading="lazy" />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className="about-decor decor-object">
        <img src={decorImages.object} alt="" loading="lazy" />
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9} className="about-decor decor-lego">
        <img src={decorImages.lego} alt="" loading="lazy" />
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9} className="about-decor decor-group">
        <img src={decorImages.group} alt="" loading="lazy" />
      </FadeIn>

      <div className="about-content about-profile-layout">
        <div className="about-title-block">
          <FadeIn y={40}>
            <h1 className="hero-heading section-heading">About me</h1>
          </FadeIn>
          <span>Enterprise Product Experience Design</span>
        </div>

        <div className="about-grid">
          <FadeIn y={34} className="about-profile-card">
            <h3>张海涛</h3>
            <strong>企业级产品体验设计 / 设计管理</strong>
            <div className="about-profile-line" />
            {profileItems.map(([label, value]) => (
              <section className="about-profile-item" key={label}>
                <i />
                <div>
                  <b>{label}</b>
                  <p>{value}</p>
                </div>
              </section>
            ))}
            <a className="about-ability-entry" href="#ability">
              <i><Sparkles size={19} strokeWidth={2} /></i>
              <span>
                <small>ABILITY ARCHIVE</small>
                <strong>查看个人能力与设计方法</strong>
              </span>
              <ArrowRight size={20} strokeWidth={2.2} />
            </a>
          </FadeIn>

          <div className="about-timeline">
            <FadeIn y={28}>
              <div className="about-timeline-title">
                <span>Career Timeline</span>
                <i />
              </div>
            </FadeIn>
            {careerTimeline.map((item, index) => (
              <FadeIn delay={index * 0.08} y={32} className="about-timeline-row" key={item.period}>
                <div className="about-timeline-main">
                  <span className="about-dot" />
                  <h3>{item.period}</h3>
                  <p>{item.org}<em>|</em><b>{item.role}</b></p>
                </div>
                <ul>
                  {item.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function LeadershipSummary() {
  const items = [
    ['设计评审', '统一目标、场景与交付标准。'],
    ['资产治理', '沉淀组件、模板与检查清单。'],
    ['跨职能推进', '对齐产品、研发、业务与测试。'],
  ] as const

  return (
    <section className="leadership-summary" aria-labelledby="leadership-summary-title">
      <div className="leadership-summary-intro">
        <span>LEADERSHIP / 03</span>
        <h2 id="leadership-summary-title">
          <span>让设计</span>
          <span>真正落地</span>
        </h2>
        <p>以评审机制、设计资产与跨职能协作，持续提升交付质量。</p>
        <a href="#leadership">查看实践 <ArrowRight size={17} /></a>
      </div>
      <div className="leadership-summary-grid">
        {items.map(([title, description], index) => (
          <article key={title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

const abilityBars = [
  ['跨部协作', 'Cross-functional Collaboration'],
  ['产品体验', 'Product Experience'],
  ['AIGC 能力', 'AIGC Capability'],
  ['系统搭建', 'System Building'],
  ['交互设计', 'Interaction Design'],
  ['项目管理', 'Project Management'],
] as const

const approachItems = [
  ['系统思维', 'System Thinking', '从全局视角规划产品与体验'],
  ['用户导向', 'User-Centered', '以用户需求为中心创造价值'],
  ['高效执行', 'Efficient Execution', '快速响应、高质量完成目标'],
  ['数据驱动', 'Data-Driven', '用数据洞察问题并持续优化'],
] as const

const professionalToolGroups = [
  ['设计协作', ['Figma', 'Sketch', 'Pixso', 'XD']],
  ['视觉生产', ['Photoshop', 'Illustrator', 'InDesign', 'Midjourney']],
  ['动效原型', ['After Effects', 'Premiere', 'Principle', 'CapCut']],
  ['系统效率', ['Axure', 'Blender', 'Stable Diffusion', 'MindNode']],
] as const

function ServicesSection() {
  return (
    <section className="services-section" id="ability">
      <div className="ability-starfield" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <div className="ability-shell">
        <h1>Ability</h1>
        <p className="ability-kicker">个人能力 <span>/ Core Competencies</span></p>

        <article className="ability-section">
          <strong className="ability-number">01</strong>
          <div className="ability-content">
            <h3>个人能力概述 <span>Personal Skills Overview</span></h3>
            <p className="ability-lead">具备全面的设计思维与执行能力，擅长测试、沟通、视觉设计、分析、交互与管理，以用户为中心，打造高效、可靠的设计解决方案。</p>
            <p className="ability-copy">Comprehensive abilities in testing, communication, visual design, analysis, interaction, and management. User-centered, delivering effective and impactful solutions.</p>
            <div className="ability-overview-grid">
              <section className="ability-card">
                <h4>能力雷达图 <span>/ Skill Radar</span></h4>
                <div className="ability-radar">
                  <svg viewBox="0 0 420 360" role="img" aria-label="测试、视觉、交互、管理、分析、沟通六维能力雷达图">
                    <polygon className="radar-grid outer" points="210,32 340,107 340,253 210,328 80,253 80,107" />
                    <polygon className="radar-grid middle" points="210,92 288,137 288,223 210,268 132,223 132,137" />
                    <polygon className="radar-grid inner" points="210,151 240,168 240,202 210,219 180,202 180,168" />
                    <polygon className="radar-fill" points="210,94 310,132 320,234 210,278 112,224 96,130" />
                    <polygon className="radar-line" points="210,94 310,132 320,234 210,278 112,224 96,130" />
                    <text x="210" y="24">测试</text>
                    <text x="368" y="122">视觉</text>
                    <text x="368" y="260">交互</text>
                    <text x="210" y="356">管理</text>
                    <text x="48" y="260">分析</text>
                    <text x="48" y="122">沟通</text>
                  </svg>
                </div>
              </section>
              <section className="ability-card">
                <h4>核心标签 <span>/ Core Tags</span></h4>
                <p className="ability-tags">制造业 IT 产品体验&nbsp; | &nbsp;设计评审与资产治理&nbsp; | &nbsp;MES / 智能仓储 / 数字孪生场景&nbsp; | &nbsp;跨职能项目推进</p>
              </section>
            </div>
          </div>
        </article>

        <article className="ability-section">
          <strong className="ability-number">02</strong>
          <div className="ability-content">
            <h3>技能优势 <span>Skill Advantages</span></h3>
            <p className="ability-lead">跨部门协作，覆盖产品体验、AIGC、系统搭建、交互设计与项目管理等多维能力。</p>
            <section className="ability-card ability-card-wide">
              <h4>技能维度 <span>/ Skill Dimensions</span></h4>
              <div className="ability-bars">
                {abilityBars.map(([label, subLabel]) => (
                  <div className="ability-bar" key={label}>
                    <strong>{label}</strong>
                    <em>{subLabel}</em>
                    <span><i /></span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </article>

        <article className="ability-section">
          <strong className="ability-number">03</strong>
          <div className="ability-content">
            <h3>专业工具 <span>Professional Tools</span></h3>
            <p className="ability-copy">熟练运用行业领先的设计与生产力工具，保障高质量高效率的设计交付。</p>
            <div className="ability-tool-matrix">
              {professionalToolGroups.map(([group, tools]) => (
                <section className="ability-tool-group" key={group}>
                  <h4>{group}</h4>
                  <div>
                    {tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </article>

        <article className="ability-section">
          <strong className="ability-number">04</strong>
          <div className="ability-content">
            <h3>价值观与方法 <span>Value & Approach</span></h3>
            <p className="ability-copy">以数据驱动设计决策，以系统思维推进项目落地，关注用户价值与业务增长。</p>
            <div className="ability-approach-grid">
              {approachItems.map(([name, english, desc], index) => (
                <section className="ability-approach" key={name}>
                  <em>{String(index + 1).padStart(2, '0')}</em>
                  <b>{name}</b>
                  <span>{english}</span>
                  <p>{desc}</p>
                </section>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

function AbilityPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [])

  return (
    <main className="ability-page">
      <CaseRouteNavigation
        className="ability-page-nav"
        label="AFEE / ABILITY ARCHIVE"
        backHref="#about"
        backLabel="返回 About"
      />
      <ServicesSection />
    </main>
  )
}

const projects = [
  {
    number: '01',
    category: '悟空智能点检',
    name: 'AR Industrial Inspection System',
    summary: '串联任务、设备识别与异常协作，并拓展 Apple Vision Pro 空间点检体验。',
    role: '体验设计 / 交互 / UI',
    status: '脱敏案例 / Vision Pro 概念拓展',
    tags: ['Workflow Redesign', 'Spatial Interaction', 'Multi-device Experience'],
    actions: [{ href: '#wukong-device', label: '完整产品设计案例' }],
    images: [wukongArPreview, wukongCover],
  },
  {
    number: '02',
    category: '自建设计平台及B端图标库',
    name: 'ADesign Platform & B-End Icon Library',
    summary: '统一规范、组件、模板与 AI 生成入口，降低设计资产查找、复用与协作成本。',
    role: '平台规划 / Design System / UI',
    status: '脱敏展示',
    tags: ['Design System', 'AI-assisted Workflow', 'Asset Governance'],
    actions: [
      { href: '#adesign-platform', label: 'ADesign' },
      { href: '#b-icon-library', label: 'Icon Library' },
    ],
    images: [adesignPreview, bIconLibraryPreview],
  },
  {
    number: '03',
    category: '数字孪生·智能厂区',
    name: 'Smart Industrial Campus Digital Twin',
    summary: '将园区、设备、告警与能耗信息组织为面向运营任务的可视化决策界面。',
    role: '信息架构 / 数据可视化 / UI',
    status: '脱敏展示',
    tags: ['Industrial Dashboard', 'Information Architecture', 'Digital Twin'],
    actions: [{ href: '#digital-twin-park', label: 'View Case' }],
    images: [showcase01],
  },
  {
    number: '04',
    category: '小米智能驾舱-试设计',
    name: 'Xiaomi Smart Cockpit Concept Design',
    summary: '围绕停车休息场景组织座椅、氛围、影音与安全条件的联动体验。',
    role: '概念体验 / UI',
    status: '概念设计',
    tags: ['Scenario Design', 'Cockpit UI', 'Multi-device Experience'],
    actions: [{ href: '#xiaomi-cockpit', label: 'View Case' }],
    images: [xiaomiCockpitPreview],
  },
  {
    number: '05',
    category: '企业级B端组件化',
    name: 'Enterprise Component System',
    summary: '以 Token、基础组件、业务组件和页面模板支撑跨系统一致性交付。',
    role: 'Design System / UI Governance',
    status: '脱敏展示',
    tags: ['Design System', 'Component Governance', 'Industrial UI'],
    actions: [{ href: '#enterprise-component-system', label: 'View Case' }],
    images: [enterpriseComponentsPreview],
  },
]

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number]
  index: number
}) {
  return (
    <div className="project-sticky-shell">
      <article
        className="project-card"
        style={{ top: `calc(5.5rem + ${index * 18}px)` }}
      >
        <div className="project-top">
          <strong>{project.number}</strong>
          <div className="project-title-group">
            <span>{project.category}</span>
            <h3>{project.name}</h3>
          </div>
          <div className="project-context">
            <b>{project.status}</b>
            <p>{project.summary}</p>
            <small>我的角色：{project.role}</small>
            <ul>
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </div>
          <div className="project-actions">
            {project.actions.map((action) => (
              <LiveProjectButton href={action.href} label={action.label} key={action.href} />
            ))}
          </div>
        </div>
        <div className={`project-images project-images-${project.images.length}`}>
          {project.images.map((src, imageIndex) => (
            <figure className={imageIndex === 0 ? 'project-image-primary' : 'project-image-secondary'} key={src}>
              <a
                className="project-image-link"
                href={project.actions[Math.min(imageIndex, project.actions.length - 1)].href}
                aria-label={`查看${project.category}${project.actions.length > 1 ? `：${project.actions[Math.min(imageIndex, project.actions.length - 1)].label}` : ''}`}
              >
                <img
                  src={src}
                  alt={`${project.name} ${imageIndex === 0 ? 'project overview' : 'supporting interface'}`}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
              </a>
            </figure>
          ))}
        </div>
      </article>
    </div>
  )
}

function ProjectsSection() {
  return (
    <section className="projects-section" id="projects">
      <header className="projects-heading-row">
        <div><span className="home-section-kicker">01 / SELECTED WORK</span><h2>Project<span aria-hidden="true"> / 05</span></h2></div>
        <p>五项代表案例覆盖现场工作流、设计资产平台、数字孪生运营、智能座舱与企业级组件治理。</p>
      </header>
      <div className="project-stack">
        {projects.map((project, index) => (
          <ProjectCard
            project={project}
            index={index}
            key={project.number}
          />
        ))}
      </div>
    </section>
  )
}

function ContactQrModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const modalRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return undefined

    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !modalRef.current) return
      const focusable = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>('button, a[href]'),
      ).filter((element) => !element.hasAttribute('disabled'))
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      trigger?.focus()
    }
  }, [onClose, open])

  if (!open) return null

  return (
    <div ref={modalRef} className="qr-modal" role="dialog" aria-modal="true" aria-label="微信二维码">
      <button className="qr-modal-backdrop" type="button" aria-label="关闭二维码弹窗" onClick={onClose} />
      <div className="qr-card">
        <button ref={closeRef} className="qr-close" type="button" onClick={onClose} aria-label="关闭">×</button>
        <img src={wechatQr} alt="微信二维码" />
        <div className="qr-actions">
          <a href={wechatQr} download="afee-wechat-qr.jpg">保存二维码</a>
        </div>
      </div>
    </div>
  )
}

function ContactSection() {
  const [showQr, setShowQr] = useState(false)

  return (
    <section className="contact-section-jack" id="contact">
      <h2 className="hero-heading section-heading">Contact</h2>
      <div className="contact-info">
        <a href="tel:17759153261">17759153261</a>
        <a href="mailto:afee0719@gmail.com">afee0719@gmail.com</a>
      </div>
      <div className="contact-actions">
        <button className="qr-contact-button" type="button" onClick={() => setShowQr(true)}>
          联系我
        </button>
        <a className="contact-resume-link" href="#resume">查看网页版简历</a>
      </div>
      <ContactQrModal open={showQr} onClose={() => setShowQr(false)} />
    </section>
  )
}

function CaseMetaGrid({
  items,
  light = false,
}: {
  items: readonly (readonly [string, string])[]
  light?: boolean
}) {
  return (
    <div className={`case-meta-grid${light ? ' is-light' : ''}`} aria-label="项目基本信息">
      {items.map(([label, value]) => (
        <section key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </section>
      ))}
    </div>
  )
}

function ZoomableImage({
  src,
  alt,
  loading = 'lazy',
}: {
  src: string
  alt: string
  loading?: 'eager' | 'lazy'
}) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return undefined

    const trigger = triggerRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
      if (event.key === 'Tab') {
        event.preventDefault()
        closeRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      trigger?.focus()
    }
  }, [open])

  return (
    <>
      <button ref={triggerRef} className="zoomable-image" type="button" onClick={() => setOpen(true)} aria-label={`放大查看：${alt}`}>
        <img src={src} alt={alt} loading={loading} decoding="async" />
        <span>点击放大</span>
      </button>
      {open && (
        <div className="image-lightbox" role="dialog" aria-modal="true" aria-label={`图片预览：${alt}`} onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false)
        }}>
          <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="关闭图片预览"><X size={21} /></button>
          <img src={src} alt={alt} decoding="async" />
        </div>
      )}
    </>
  )
}

function WukongProjectPage() {
  const specs = [
    ['项目状态', '脱敏展示'],
    ['我的角色', '体验设计 / 交互 / UI'],
    ['项目周期', '阶段性项目'],
    ['团队协作', '产品 / 研发 / 业务'],
    ['负责范围', '工作流 / 原型 / 视觉'],
    ['定性结果', '串联任务、识别与异常协作'],
  ] as const
  return (
    <main className="wukong-page wukong-vision-page">
      <header className="wukong-detail-hero">
        <SubtleAmbientMotion />
        <CaseRouteNavigation className="wukong-detail-nav" label="WUKONG CASE STUDY" />
        <section className="wukong-hero-grid">
          <div className="wukong-hero-copy">
            <p>AR 工业巡检 / VISION PRO 概念拓展</p>
            <h1>悟空智能点检</h1>
            <span>Wukong Intelligent Inspection</span>
            <p className="wukong-hero-desc">面向工业现场点检，把任务接收、路径导航、设备识别、数据查看和异常协作组织为连续工作流，减少信息在多入口之间切换。</p>
            <div className="wukong-hero-actions">
              <button type="button" onClick={() => document.getElementById('wukong-case-body')?.scrollIntoView({ block: 'start' })}>查看完整案例 <ArrowRight size={17} /></button>
            </div>
          </div>
          <div className="wukong-hero-visual">
            <img src={visionProHardware} alt="Apple Vision Pro，悟空空间点检概念方案的目标设备" width="820" height="530" />
            <p>APPLE VISION PRO <span>目标设备 / 概念方案</span></p>
          </div>
        </section>
        <CaseMetaGrid items={specs} />
      </header>

      <Suspense fallback={<p className="wk-loading" role="status">正在载入产品设计案例…</p>}><WukongVisionCase /></Suspense>
      <section className="wukong-archive">
        <details><summary><span>ARCHIVE / 原始 AR 设计稿</span><span>任务导航、设备识别与完整长图</span></summary>
          <p>以下保留原有 AR 方案，作为 Vision Pro 概念拓展的工作流来源；设备形态和界面表达与新方案不同。</p>
          <ZoomableImage src={wukongArScreens} alt="原始 AR 巡检任务与导航界面" />
          <ZoomableImage src={wukongCaseLong} alt="原始悟空智能点检流程、界面与状态设计长图" />
        </details>
        <p className="wk-asset-credit">设备图片：<a href="https://www.apple.com/apple-vision-pro/" target="_blank" rel="noreferrer">Apple 官网</a> · 项目为独立概念展示。</p>
        <a className="wk-back-projects" href="#projects"><ArrowLeft size={17} />返回全部项目</a>
      </section>
    </main>
  )
}

type ADesignInteractiveItem = {
  title: string
  label: string
  description: string
  icon: LucideIcon
  points: readonly string[]
}

const adesignBackgroundItems: readonly ADesignInteractiveItem[] = [
  {
    title: '统一视觉规范',
    label: 'SYSTEM STANDARD',
    description: '建立统一的视觉规则与体验基线，让跨系统、跨团队的设计语言保持一致。',
    icon: Target,
    points: ['设计原则', '栅格与版式', '交互基线'],
  },
  {
    title: '沉淀组件资产',
    label: 'ASSET LIBRARY',
    description: '把高频模式沉淀为可复用组件，减少重复设计并提升交付稳定性。',
    icon: Layers3,
    points: ['基础组件', '业务组件', '页面模板'],
  },
  {
    title: '支撑多业务线',
    label: 'SCALABLE SYSTEM',
    description: '以可扩展架构承接不同业务场景，让规范与效率在规模化中持续生效。',
    icon: Workflow,
    points: ['多业务适配', '权限协同', '版本管理'],
  },
  {
    title: '塑造品牌体验',
    label: 'BRAND EXPERIENCE',
    description: '将品牌识别融入每一个操作触点，形成专业、可靠且一致的产品印象。',
    icon: ShieldCheck,
    points: ['品牌一致性', '品质控制', '体验度量'],
  },
]

const adesignCapabilityItems: readonly ADesignInteractiveItem[] = [
  {
    title: '规范 / 组件共享',
    label: 'DESIGN SYSTEM',
    description: '统一设计规则、组件状态与交付标准，构建设计资产的共同语言。',
    icon: Layers3,
    points: ['Token 变量', '组件文档', '版本追踪'],
  },
  {
    title: '主题定制 / 样式参考',
    label: 'THEME ENGINE',
    description: '通过品牌主题与场景模板，快速生成稳定且可扩展的界面风格。',
    icon: Palette,
    points: ['主题切换', '样式映射', '品牌预设'],
  },
  {
    title: 'AI 自助绘图',
    label: 'AIGC WORKFLOW',
    description: '把提示词、模型与素材流程整合进工作台，降低创意生产门槛。',
    icon: WandSparkles,
    points: ['智能生图', '批量变体', '结果管理'],
  },
  {
    title: '模板 / 素材 / 模型广场',
    label: 'CREATIVE MARKET',
    description: '集中管理模板、素材与模型能力，让优质资产被发现、复用和持续迭代。',
    icon: LayoutGrid,
    points: ['模板中心', '素材检索', '模型管理'],
  },
]

const adesignShowcaseItems: readonly ADesignInteractiveItem[] = [
  {
    title: '规范与组件共享',
    label: 'LIBRARY',
    description: '按业务域浏览组件、规范与更新记录，快速定位可复用资产。',
    icon: Library,
    points: ['组件族分层', '状态覆盖', '版本记录'],
  },
  {
    title: 'AI 自助绘图',
    label: 'AI STUDIO',
    description: '通过结构化提示词和风格预设，生成可直接进入设计流程的视觉内容。',
    icon: Bot,
    points: ['提示词模板', '风格控制', '批量生成'],
  },
  {
    title: '模板与素材广场',
    label: 'MARKET',
    description: '聚合高质量页面模板与品牌素材，支持收藏、筛选和一键复用。',
    icon: ImageIcon,
    points: ['智能筛选', '资产收藏', '一键复用'],
  },
  {
    title: '主题与品牌管理',
    label: 'BRAND KIT',
    description: '集中维护颜色、字体、圆角与阴影等品牌变量，并预览全局影响。',
    icon: Brush,
    points: ['主题预览', '变量映射', '全局发布'],
  },
]

const adesignStrategyItems: readonly ADesignInteractiveItem[] = [
  {
    title: '规范化',
    label: 'STANDARDIZATION',
    description: '建立唯一规则源，让设计、研发和业务对同一标准形成共识。',
    icon: ShieldCheck,
    points: ['定义标准', '团队评审', '持续维护'],
  },
  {
    title: '组件化',
    label: 'COMPONENTIZATION',
    description: '将成熟模式转化为高复用资产，在统一中保留业务扩展能力。',
    icon: Box,
    points: ['模式抽象', '组件建设', '场景验证'],
  },
  {
    title: '品质化',
    label: 'QUALITY UPGRADE',
    description: '通过检查清单与体验度量，持续提升产品的一致性和完成度。',
    icon: Sparkles,
    points: ['体验巡检', '质量评分', '问题闭环'],
  },
  {
    title: '品牌化',
    label: 'BRAND IDENTITY',
    description: '把品牌基因注入设计系统，使产品体验成为品牌资产的一部分。',
    icon: Rocket,
    points: ['识别提炼', '规则映射', '体验沉淀'],
  },
]

const adesignValueItems: readonly ADesignInteractiveItem[] = [
  {
    title: '统一体验',
    label: 'CONSISTENCY',
    description: '同一套原则覆盖跨端、跨系统和跨业务的核心体验。',
    icon: Check,
    points: ['统一标准', '统一语言', '统一质量'],
  },
  {
    title: '提升效率',
    label: 'EFFICIENCY',
    description: '减少重复劳动，让团队把时间投入到真正需要解决的问题。',
    icon: Zap,
    points: ['复用提速', '自动检查', '快速交付'],
  },
  {
    title: '强化协作',
    label: 'COLLABORATION',
    description: '用共享资产和透明流程连接设计、研发与业务团队。',
    icon: Users,
    points: ['在线共创', '版本可见', '反馈闭环'],
  },
  {
    title: '提升品牌',
    label: 'BRAND VALUE',
    description: '用持续一致的数字体验建立专业、可信赖的品牌认知。',
    icon: Activity,
    points: ['品牌识别', '体验记忆', '资产复利'],
  },
]

const adesignImpactItems = [
  ['规范', '统一设计资产', '用共同规则连接设计、研发与业务表达。'],
  ['复用', '减少重复生产', '通过组件和模板承接高频产品模式。'],
  ['协作', '明确评审与版本', '让关键决策、变更和交付边界保持透明。'],
  ['治理', '形成维护机制', '为资产更新、质量检查与使用反馈建立闭环。'],
] as const

const adesignFutureItems = [
  ['设计智能化', '将 AI 能力嵌入资产检索、生成、检查与决策流程。'],
  ['协同自动化', '连接设计与研发数据，让版本、规范和变更自动同步。'],
  ['开放服务化', '把设计能力封装为服务，灵活支撑更多业务场景。'],
  ['安全可信化', '建立模型、素材与设计资产的权限和质量治理体系。'],
] as const

function ADesignSectionTitle({
  number,
  label,
  title,
  description,
  inverse = false,
}: {
  number: string
  label: string
  title: string
  description: string
  inverse?: boolean
}) {
  return (
    <div className={`adesign-section-title${inverse ? ' is-inverse' : ''}`}>
      <span>{number}</span>
      <div>
        <p>{label}</p>
        <h2>{title}</h2>
        <strong>{description}</strong>
      </div>
    </div>
  )
}

function ADesignPlatformPage() {
  const [activeBackground, setActiveBackground] = useState(0)
  const [activeCapability, setActiveCapability] = useState(0)
  const [activeShowcase, setActiveShowcase] = useState(0)
  const [activeStrategy, setActiveStrategy] = useState(0)
  const [activeValue, setActiveValue] = useState(0)
  const [activeImpact, setActiveImpact] = useState(0)
  const [activeFuture, setActiveFuture] = useState(0)

  const background = adesignBackgroundItems[activeBackground]
  const capability = adesignCapabilityItems[activeCapability]
  const showcase = adesignShowcaseItems[activeShowcase]
  const strategy = adesignStrategyItems[activeStrategy]
  const value = adesignValueItems[activeValue]
  const caseMeta = [
    ['项目状态', '脱敏展示'],
    ['我的角色', '平台规划 / Design System / UI'],
    ['项目周期', '持续建设'],
    ['团队协作', '产品 / 研发 / 设计'],
    ['负责范围', '规范 / 组件 / 模板 / AI 工作流'],
    ['定性结果', '建立可查找、可复用、可维护的设计资产入口'],
  ] as const

  return (
    <main className="adesign-page">
      <header className="adesign-hero">
        <CaseRouteNavigation className="adesign-top-nav" label="ADESIGN PLATFORM CASE" />

        <div className="adesign-hero-grid">
          <FadeIn className="adesign-hero-copy" y={24}>
            <p>AI 内容创作设计平台</p>
            <h1 aria-label="ADesign 自建 AIGC 设计平台">
              <span>ADesign</span>
              <small>自建 <em>AIGC</em> 设计平台</small>
            </h1>
            <strong>规范统一 · 组件共享 · 品质升级 · 品牌塑造</strong>
            <p>围绕设计资产生产、管理与协作，构建覆盖规范、组件、模板与 AI 能力的一体化平台。</p>
            <a href="#adesign-background">
              Explore the system
              <ArrowRight size={16} />
            </a>
          </FadeIn>

          <FadeIn className="adesign-platform-visual" delay={0.12} x={28} y={0}>
            <div className="adesign-visual-orbit" aria-hidden="true" />
            <div className="adesign-core-stack">
              <span>A</span>
              <small>{capability.label}</small>
            </div>
            <div className="adesign-floating-tools" role="group" aria-label="核心能力快捷切换">
              {adesignCapabilityItems.map((item, index) => {
                const Icon = item.icon
                return (
                  <button
                    className={activeCapability === index ? 'is-active' : ''}
                    type="button"
                    onClick={() => setActiveCapability(index)}
                    aria-label={`切换到${item.title}`}
                    key={item.title}
                  >
                    <Icon size={19} />
                  </button>
                )
              })}
            </div>
          </FadeIn>
        </div>

        <div className="adesign-hero-features">
          {adesignCapabilityItems.map((item, index) => {
            const Icon = item.icon
            return (
              <button
                className={activeCapability === index ? 'is-active' : ''}
                type="button"
                onClick={() => setActiveCapability(index)}
                key={item.title}
              >
                <Icon size={20} />
                <span>{item.title}</span>
              </button>
            )
          })}
        </div>
        <CaseMetaGrid items={caseMeta} light />
      </header>

      <nav className="adesign-anchor-nav" aria-label="ADesign 案例章节导航">
        {[
          ['01', '背景', '#adesign-background'],
          ['02', '能力', '#adesign-capabilities'],
          ['03', '展示', '#adesign-showcase'],
          ['04', '策略', '#adesign-strategy'],
          ['05', '价值', '#adesign-value'],
          ['06', '展望', '#adesign-future'],
        ].map(([number, label, href]) => (
          <a href={href} key={number}>
            <span>{number}</span>
            {label}
          </a>
        ))}
      </nav>

      <section className="adesign-section adesign-background-section" id="adesign-background">
        <FadeIn>
          <ADesignSectionTitle
            number="01"
            label="BACKGROUND"
            title="项目背景"
            description="从单点设计交付走向可持续的设计资产体系。"
          />
        </FadeIn>
        <div className="adesign-background-grid" role="tablist" aria-label="项目背景目标">
          {adesignBackgroundItems.map((item, index) => {
            const Icon = item.icon
            return (
              <button
                className={activeBackground === index ? 'is-active' : ''}
                type="button"
                role="tab"
                aria-selected={activeBackground === index}
                onClick={() => setActiveBackground(index)}
                key={item.title}
              >
                <Icon size={28} />
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <ChevronRight size={18} />
              </button>
            )
          })}
        </div>
        <motion.div
          className="adesign-background-detail"
          key={background.title}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: neuralEase }}
          aria-live="polite"
        >
          <div>
            <span>{background.label}</span>
            <h3>{background.title}</h3>
            <p>{background.description}</p>
          </div>
          <div>
            {background.points.map((point) => <span key={point}>{point}</span>)}
          </div>
        </motion.div>
      </section>

      <section className="adesign-section adesign-capability-section" id="adesign-capabilities">
        <FadeIn>
          <ADesignSectionTitle
            number="02"
            label="CORE CAPABILITIES"
            title="核心能力"
            description="让规范、主题、AI 与设计资产在同一个工作流中协同。"
            inverse
          />
        </FadeIn>
        <div className="adesign-capability-tabs" role="tablist" aria-label="核心能力切换">
          {adesignCapabilityItems.map((item, index) => {
            const Icon = item.icon
            return (
              <button
                className={activeCapability === index ? 'is-active' : ''}
                type="button"
                role="tab"
                aria-selected={activeCapability === index}
                onClick={() => setActiveCapability(index)}
                key={item.title}
              >
                <Icon size={22} />
                <span>{String.fromCharCode(65 + index)}.</span>
                {item.title}
              </button>
            )
          })}
        </div>
        <motion.div
          className="adesign-capability-stage"
          key={capability.title}
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: neuralEase }}
        >
          <div className="adesign-capability-diagram" aria-hidden="true">
            <div className="adesign-diagram-ring is-outer" />
            <div className="adesign-diagram-ring is-inner" />
            <div className="adesign-diagram-core">
              {(() => {
                const Icon = capability.icon
                return <Icon size={34} />
              })()}
              <span>{capability.label}</span>
            </div>
            {capability.points.map((point, index) => (
              <span className={`adesign-diagram-node node-${index + 1}`} key={point}>{point}</span>
            ))}
          </div>
          <div className="adesign-capability-copy">
            <span>{capability.label}</span>
            <h3>{capability.title}</h3>
            <p>{capability.description}</p>
            <ul>
              {capability.points.map((point) => (
                <li key={point}><Check size={15} />{point}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      <section className="adesign-section adesign-showcase-section" id="adesign-showcase">
        <FadeIn>
          <ADesignSectionTitle
            number="03"
            label="INTERFACE SHOWCASE"
            title="页面展示"
            description="选择不同能力，实时查看对应的工作台状态。"
          />
        </FadeIn>
        <div className="adesign-showcase-layout">
          <div className="adesign-showcase-tabs" role="tablist" aria-label="页面展示切换">
            {adesignShowcaseItems.map((item, index) => {
              const Icon = item.icon
              return (
                <button
                  className={activeShowcase === index ? 'is-active' : ''}
                  type="button"
                  role="tab"
                  aria-selected={activeShowcase === index}
                  onClick={() => setActiveShowcase(index)}
                  key={item.title}
                >
                  <Icon size={20} />
                  <span>{item.title}<small>{item.label}</small></span>
                  <ChevronRight size={17} />
                </button>
              )
            })}
          </div>
          <motion.div
            className={`adesign-workbench theme-${activeShowcase + 1}`}
            key={showcase.title}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: neuralEase }}
          >
            <div className="adesign-workbench-bar">
              <span /><span /><span />
              <strong>{showcase.label}</strong>
              <span aria-hidden="true">•••</span>
            </div>
            <div className="adesign-workbench-body">
              <aside>
                <span className="is-logo">A</span>
                {[LayoutGrid, Layers3, PenTool, Cpu].map((Icon, index) => (
                  <span className={index === activeShowcase ? 'is-active' : ''} aria-hidden="true" key={index}>
                    <Icon size={17} />
                  </span>
                ))}
              </aside>
              <div className="adesign-workbench-canvas">
                <header>
                  <div><span>{showcase.label}</span><h3>{showcase.title}</h3></div>
                  <span><Sparkles size={15} />资产工作台</span>
                </header>
                <div className="adesign-canvas-grid">
                  {showcase.points.map((point, index) => (
                    <article key={point}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <div><i /><i /><i /></div>
                      <strong>{point}</strong>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="adesign-section adesign-strategy-section" id="adesign-strategy">
        <FadeIn>
          <ADesignSectionTitle
            number="04"
            label="DESIGN STRATEGY"
            title="设计策略"
            description="以规范为起点，让设计资产持续升级并形成品牌价值。"
          />
        </FadeIn>
        <div className="adesign-strategy-track" role="tablist" aria-label="设计策略步骤">
          {adesignStrategyItems.map((item, index) => {
            const Icon = item.icon
            return (
              <button
                className={activeStrategy === index ? 'is-active' : ''}
                type="button"
                role="tab"
                aria-selected={activeStrategy === index}
                onClick={() => setActiveStrategy(index)}
                key={item.title}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <Icon size={25} />
                <strong>{item.title}</strong>
                <small>{item.label}</small>
              </button>
            )
          })}
        </div>
        <motion.div
          className="adesign-strategy-detail"
          key={strategy.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div><span>{strategy.label}</span><h3>{strategy.title}</h3><p>{strategy.description}</p></div>
          <ol>
            {strategy.points.map((point, index) => (
              <li key={point}><span>{index + 1}</span>{point}</li>
            ))}
          </ol>
        </motion.div>
      </section>

      <section className="adesign-section adesign-value-section" id="adesign-value">
        <FadeIn>
          <ADesignSectionTitle
            number="05"
            label="DESIGN VALUE"
            title="价值输出"
            description="把设计系统从规范文档转化为可衡量、可复用的组织能力。"
          />
        </FadeIn>
        <div className="adesign-value-layout">
          <div className="adesign-value-options" role="tablist" aria-label="设计价值切换">
            {adesignValueItems.map((item, index) => {
              const Icon = item.icon
              return (
                <button
                  className={activeValue === index ? 'is-active' : ''}
                  type="button"
                  role="tab"
                  aria-selected={activeValue === index}
                  onClick={() => setActiveValue(index)}
                  key={item.title}
                >
                  <Icon size={23} />
                  <span>{item.title}<small>{item.label}</small></span>
                </button>
              )
            })}
          </div>
          <motion.div
            className="adesign-value-focus"
            key={value.title}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <span>{String(activeValue + 1).padStart(2, '0')}</span>
            <div><small>{value.label}</small><h3>{value.title}</h3><p>{value.description}</p></div>
            <ul>{value.points.map((point) => <li key={point}><Check size={15} />{point}</li>)}</ul>
          </motion.div>
        </div>

        <div className="adesign-impact" aria-label="设计价值指标">
          {adesignImpactItems.map(([metric, label, description], index) => (
            <button
              className={activeImpact === index ? 'is-active' : ''}
              type="button"
              onClick={() => setActiveImpact(index)}
              key={metric}
            >
              <span>{metric}</span>
              <strong>{label}</strong>
              <i><span style={{ width: activeImpact === index ? '100%' : `${70 + index * 7}%` }} /></i>
              <p>{description}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="adesign-section adesign-future-section" id="adesign-future">
        <div className="adesign-future-copy">
          <FadeIn>
            <ADesignSectionTitle
              number="06"
              label="FUTURE OUTLOOK"
              title="设计展望"
              description="让规范与智能共同演进，构建企业设计协同的新基础设施。"
            />
          </FadeIn>
          <div className="adesign-future-options" role="tablist" aria-label="未来能力方向">
            {adesignFutureItems.map(([title], index) => (
              <button
                className={activeFuture === index ? 'is-active' : ''}
                type="button"
                role="tab"
                aria-selected={activeFuture === index}
                onClick={() => setActiveFuture(index)}
                key={title}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>{title}
              </button>
            ))}
          </div>
          <motion.p
            key={adesignFutureItems[activeFuture][0]}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {adesignFutureItems[activeFuture][1]}
          </motion.p>
        </div>
        <div className="adesign-future-orbit" aria-hidden="true">
          <div className="adesign-future-ring ring-1" />
          <div className="adesign-future-ring ring-2" />
          <span>A</span>
          {[Sparkles, Workflow, Rocket, ShieldCheck].map((Icon, index) => (
            <i className={`future-node node-${index + 1}${activeFuture === index ? ' is-active' : ''}`} key={index}><Icon size={20} /></i>
          ))}
        </div>
      </section>

      <footer className="adesign-footer">
        <div><span>ADesign</span><p>In-house AIGC Design Platform Case Study</p></div>
        <a href="#projects">Back to projects <ArrowRight size={17} /></a>
      </footer>
    </main>
  )
}

function DesignAssetCasePage({
  label,
  title,
  subtitle,
  description,
  image,
}: {
  label: string
  title: string
  subtitle: string
  description: string
  image: string
}) {
  return (
    <main className="design-case-page">
      <header className="design-case-hero">
        <CaseRouteNavigation className="design-case-nav" label={label} />
        <section className="design-case-intro">
          <span>02</span>
          <div>
            <p>{subtitle}</p>
            <h1>{title}</h1>
            <strong>规范统一 · 组件共享 · 品质升级 · 品牌塑造</strong>
            <p>{description}</p>
          </div>
        </section>
      </header>
      <section className="design-case-long">
        <ZoomableImage src={image} alt={`${title}设计规范、组件与应用案例`} />
      </section>
    </main>
  )
}

const digitalTwinViews = [
  {
    number: '01',
    label: 'GLOBAL OVERVIEW',
    title: '园区总览',
    description: '先回答园区现在怎么样：把建筑、设备、产能、告警与碳排放统一到一张运营视图中，帮助管理者快速识别全局状态。',
    caption: '园区对象、运行状态与异常信息在同一层级完成总览。',
    image: showcase02,
  },
  {
    number: '02',
    label: 'ENVIRONMENT & ENERGY',
    title: '环境与能耗',
    description: '围绕能源中心、变配电站和生产车间组织能耗结构、趋势与节能建议，让空间对象与运营指标形成直接关联。',
    caption: '从园区空间进入环境与能耗指标，减少跨系统查找。',
    image: showcase03,
  },
  {
    number: '03',
    label: 'DATA ANALYSIS',
    title: '数据分析',
    description: '将业务分布、能耗对比、告警趋势与综合评分转化为可比较的指标，支持问题定位、趋势判断与持续优化。',
    caption: '以对比、趋势与异常优先级支撑运营决策。',
    image: showcase04,
  },
] as const

function DigitalTwinProjectPage() {
  const caseMeta = [
    ['项目状态', '脱敏展示'],
    ['我的角色', '信息架构 / 数据可视化 / UI'],
    ['项目周期', '阶段性项目'],
    ['团队协作', '产品 / 研发 / 园区业务'],
    ['负责范围', '园区总览 / 环境能耗 / 数据分析'],
    ['定性结果', '形成看全局、查对象、做判断的浏览路径'],
  ] as const

  return (
    <main className="digital-twin-embed-page">
      <header className="digital-twin-case-hero">
        <SubtleAmbientMotion />
        <CaseRouteNavigation className="digital-twin-case-nav" label="FOXC0NN DIGITAL TWIN CASE" />
        <div className="digital-twin-case-grid">
          <div>
            <p>SMART INDUSTRIAL CAMPUS</p>
            <h1>厂区数字孪生运营平台</h1>
            <strong>连接园区、设备与数据，支撑运营判断和异常处置。</strong>
            <p>面对园区信息分散、监控对象复杂和角色关注点不同的问题，重新组织总览、设备、告警与能耗信息，让管理者先看全局、再定位对象、最后进入任务。</p>
          </div>
          <img src={showcase01} alt="厂区数字孪生运营平台项目封面" loading="eager" />
        </div>
        <CaseMetaGrid items={caseMeta} />
      </header>
      <section className="digital-twin-story" aria-labelledby="digital-twin-story-title">
        <header className="digital-twin-story-intro">
          <span>CASE NARRATIVE / 03 CORE VIEWS</span>
          <div>
            <h2 id="digital-twin-story-title">从全局态势到运营决策</h2>
            <p>保留三个最能说明项目逻辑的核心视图，按“先看全局、再看专题、最后做分析”的顺序组织内容。</p>
          </div>
        </header>
        <nav className="digital-twin-story-nav" aria-label="数字孪生案例章节">
          {digitalTwinViews.map((view) => (
            <button
              type="button"
              onClick={() => document.getElementById(`digital-twin-view-${view.number}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              key={view.number}
            >
              <span>{view.number}</span>
              {view.title}
            </button>
          ))}
        </nav>
        <div className="digital-twin-story-list">
          {digitalTwinViews.map((view, index) => (
            <article
              className={`digital-twin-story-item${index % 2 ? ' is-reverse' : ''}`}
              id={`digital-twin-view-${view.number}`}
              key={view.number}
            >
              <div className="digital-twin-story-copy">
                <strong>{view.number}</strong>
                <span>{view.label}</span>
                <h3>{view.title}</h3>
                <p>{view.description}</p>
              </div>
              <figure>
                <ZoomableImage src={view.image} alt={`厂区数字孪生运营平台：${view.title}`} />
                <figcaption>{view.caption}</figcaption>
              </figure>
            </article>
          ))}
        </div>
      </section>
      <section className="digital-twin-prototype-cta" aria-labelledby="digital-twin-prototype-title">
        <div>
          <span>INTERACTIVE PROTOTYPE</span>
          <h2 id="digital-twin-prototype-title">继续查看完整交互原型</h2>
          <p>完整版本保留章节切换与界面状态演示，作为需要深入了解时的独立入口。</p>
        </div>
        <a href={digitalTwinPrototypeUrl} target="_blank" rel="noreferrer">
          打开交互原型 <ArrowRight size={18} />
        </a>
      </section>
    </main>
  )
}

const xiaomiHeroParticles = [
  [7, 22, 0.2, 3], [14, 68, 1.4, 2], [23, 35, 2.1, 4], [31, 82, 0.8, 2],
  [42, 16, 2.8, 3], [49, 58, 1.1, 2], [58, 29, 3.2, 4], [66, 74, 0.4, 2],
  [73, 12, 1.9, 3], [79, 47, 3.6, 2], [87, 25, 2.4, 4], [93, 72, 1.2, 2],
  [11, 88, 3.9, 3], [37, 47, 0.7, 2], [61, 91, 2.9, 3], [89, 89, 1.6, 2],
] as const

function XiaomiCockpitProjectPage() {
  const modes = [
    ['休息模式', '座舱进入低亮度沉浸状态，联动座椅、氛围灯与屏幕内容。'],
    ['午休小憩', '一键调整座椅角度与空调风量，降低打扰并保留安全提示。'],
    ['露营观影', '将中控屏切换为场景化影音入口，支持个性化氛围设置。'],
    ['安全提醒', '保留 P 档、车窗、门锁、电量等关键安全条件校验。'],
  ] as const
  const [activeMode, setActiveMode] = useState(0)
  const active = modes[activeMode]

  return (
    <main className="xiaomi-page">
      <header className="xiaomi-hero">
        <div className="xiaomi-tech-field" aria-hidden="true">
          <i className="xiaomi-tech-orbit orbit-one" />
          <i className="xiaomi-tech-orbit orbit-two" />
          <i className="xiaomi-tech-scan" />
          {xiaomiHeroParticles.map(([left, top, delay, size], index) => (
            <span
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: `${size}px`,
                height: `${size}px`,
                animationDelay: `${delay}s`,
              }}
              key={index}
            />
          ))}
        </div>
        <CaseRouteNavigation className="xiaomi-nav" label="XIAOMI SMART COCKPIT CASE" />
        <section className="xiaomi-intro">
          <div className="xiaomi-logo-mark">
            <svg viewBox="0 0 48 48" role="img" aria-label="Xiaomi logo">
              <path d="M10.5 14h13.4c5.2 0 9.4 4.2 9.4 9.4V34h-5.8V23.8c0-2.2-1.8-4-4-4h-1.6V34h-5.8V19.8h-5.6V34H4.7V14h5.8Z" />
              <path d="M36.2 14h5.8v5.8h-5.8zM36.2 22.2H42V34h-5.8z" />
            </svg>
          </div>
          <p>小米智能驾舱-试设计</p>
          <h1>休息模式方案设计</h1>
          <span>让每一次停车，都成为身心的放松时刻。</span>
          <div className="xiaomi-mode-card">
            <strong>{String(activeMode + 1).padStart(2, '0')}</strong>
            <h2>{active[0]}</h2>
            <p>{active[1]}</p>
          </div>
          <div className="xiaomi-mode-tabs" role="tablist" aria-label="小米智能驾舱场景切换">
            {modes.map(([title], index) => (
              <button
                className={activeMode === index ? 'active' : ''}
                type="button"
                onClick={() => setActiveMode(index)}
                aria-selected={activeMode === index}
                role="tab"
                key={title}
              >
                {title}
              </button>
            ))}
          </div>
        </section>
      </header>

      <section className="xiaomi-case-body">
        <div className="xiaomi-quick-actions">
          {['方案背景', '竞品分析', '体验流程', '核心体验', '注意事项'].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="xiaomi-long-shot">
          <ZoomableImage src={xiaomiCockpitCase} alt="小米智能驾舱休息模式场景、流程与界面案例" />
        </div>
      </section>
    </main>
  )
}

function EnterpriseComponentProjectPage() {
  const layers = [
    ['01', '设计资产底座', '从设计原则、Design Token 到基础组件，建立稳定可复用的系统资产。'],
    ['02', '业务组件沉淀', '围绕表格、看板、告警、设备卡片等高频场景沉淀业务组件。'],
    ['03', '页面模板复用', '用可组合模板承接复杂页面，减少重复生产与跨项目设计偏差。'],
    ['04', '深色工业主题', '统一数据可视化、状态色、控件层级和工业大屏视觉规范。'],
  ] as const
  const [activeLayer, setActiveLayer] = useState(0)
  const active = layers[activeLayer]

  return (
    <main className="enterprise-page">
      <header className="enterprise-hero">
        <SubtleAmbientMotion />
        <CaseRouteNavigation className="enterprise-nav" label="FOXC0NN COMPONENT SYSTEM CASE" />
        <section className="enterprise-intro">
          <div>
            <p>Design System / Component Library / Enterprise Experience</p>
            <h1>企业级B端组件化</h1>
            <span>面向工业、制造与企业管理平台，搭建可持续复用的设计资产底座。</span>
          </div>
          <div className="enterprise-panel">
            <strong>{active[0]}</strong>
            <h2>{active[1]}</h2>
            <p>{active[2]}</p>
            <div className="enterprise-layer-tabs" role="tablist" aria-label="企业级组件系统模块切换">
              {layers.map(([number, title], index) => (
                <button
                  className={activeLayer === index ? 'active' : ''}
                  type="button"
                  onClick={() => setActiveLayer(index)}
                  aria-selected={activeLayer === index}
                  role="tab"
                  key={number}
                >
                  <span>{number}</span>
                  {title}
                </button>
              ))}
            </div>
          </div>
        </section>
      </header>

      <section className="enterprise-case-body">
        <section className="enterprise-asset-library" aria-labelledby="enterprise-asset-library-title">
          <div className="enterprise-asset-heading">
            <div>
              <span>05 / INTERACTIVE ASSET LIBRARY</span>
              <h2 id="enterprise-asset-library-title">企业视觉资产系统</h2>
              <p>将图标、加载反馈、空状态、业务状态与插画素材统一纳入可搜索、可筛选、可下载的设计资产库。</p>
            </div>
            <dl className="enterprise-asset-stats">
              <div><dt>500</dt><dd>Icons</dd></div>
              <div><dt>20</dt><dd>Loaders</dd></div>
              <div><dt>32</dt><dd>Empty States</dd></div>
              <div><dt>152</dt><dd>Extended Assets</dd></div>
            </dl>
          </div>

          <div className="enterprise-asset-frame">
            <div className="enterprise-asset-toolbar">
              <div>
                <strong>LIVE ASSET SYSTEM</strong>
                <span>V4.1.0 · SEARCH / FILTER / THEME / DOWNLOAD</span>
              </div>
              <a href={enterpriseAssetLibraryUrl} target="_blank" rel="noreferrer">
                独立打开 <ArrowRight size={16} />
              </a>
            </div>
            <iframe
              src={enterpriseAssetLibraryUrl}
              title="AFEE 企业视觉资产系统"
              loading="lazy"
            />
          </div>
        </section>

        <div className="enterprise-case-archive">
          <span>COMPONENT SYSTEM CASE ARCHIVE</span>
          <h2>组件体系设计总览</h2>
        </div>
        <div className="enterprise-quick-actions">
          {['设计基础', '基础组件', '业务组件', '页面模板', '工业主题'].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="enterprise-long-shot">
          <ZoomableImage src={enterpriseComponentSystemCase} alt="企业级B端组件系统、业务组件与页面模板案例" />
        </div>
      </section>
    </main>
  )
}

function RecruitingPageHeader({ label }: { label: string }) {
  const [showQr, setShowQr] = useState(false)

  return (
    <>
      <header className="recruiting-page-header">
        <a href="#hero" aria-label="返回首页">AFEE</a>
        <span>{label}</span>
        <PortfolioNavigation inlineOnMobile onContact={() => setShowQr(true)} />
      </header>
      <ContactQrModal open={showQr} onClose={() => setShowQr(false)} />
    </>
  )
}

function AboutPage() {
  return (
    <main className="recruiting-page about-page">
      <RecruitingPageHeader label="ABOUT / PROFILE" />
      <AboutSection />
      <section className="about-next-step">
        <span>NEXT</span>
        <h2>从个人经历继续查看能力结构与设计方法</h2>
        <a href="#ability">进入 Ability Archive <ArrowRight size={17} /></a>
      </section>
    </main>
  )
}

const leadershipCases = [
  {
    number: '01',
    title: '企业设计资产治理',
    context: '多业务系统长期并行，界面规则、组件状态和交付方式逐渐分散。',
    task: '建立团队可理解、研发可执行、业务可扩展的共同设计基线。',
    action: '组织规则梳理与设计评审，把高频模式沉淀为 Token、组件、模板和检查清单，并明确资产维护边界。',
    result: '形成可查找、可复用、可持续维护的设计资产入口，降低跨项目重复解释。',
    reflection: '设计系统的价值不在组件数量，而在规则能否进入日常协作和质量判断。',
  },
  {
    number: '02',
    title: '复杂工业产品推进',
    context: '现场任务涉及业务、产品、研发与设备数据，多角色对信息优先级理解不同。',
    task: '让需求、关键流程和交付标准在跨职能团队中保持一致。',
    action: '以场景和任务为单位组织工作坊、原型评审与风险清单，用可视化流程连接业务规则和界面方案。',
    result: '让关键决策、异常路径和版本变化更透明，支持方案持续迭代。',
    reflection: '复杂项目首先需要建立共同问题框架，再讨论具体界面表达。',
  },
] as const

function LeadershipPage() {
  const mechanisms = [
    ['评审机制', '目标、场景、约束、风险与验收标准'],
    ['质量机制', '关键流程走查、状态覆盖与交付检查'],
    ['资产机制', '组件、模板、规则与版本记录'],
    ['协同机制', '决策记录、责任边界与变更同步'],
    ['成长机制', '案例复盘、方法共享与实践反馈'],
  ] as const

  return (
    <main className="recruiting-page leadership-page">
      <RecruitingPageHeader label="LEADERSHIP / SYSTEMS" />
      <section className="recruiting-hero">
        <SubtleAmbientMotion />
        <p>DESIGN LEADERSHIP</p>
        <h1>让设计成为团队可持续执行的产品能力</h1>
        <span>以项目推进、质量机制与资产治理说明我如何组织复杂工作，而不是罗列抽象管理词。</span>
      </section>
      <section className="leadership-case-list" aria-label="领导力案例">
        {leadershipCases.map((item) => (
          <article className="leadership-case" key={item.number}>
            <header><span>{item.number}</span><h2>{item.title}</h2><b>脱敏案例 / 定性结果</b></header>
            <div>
              <section><span>SITUATION</span><p>{item.context}</p></section>
              <section><span>TASK</span><p>{item.task}</p></section>
              <section><span>ACTION</span><p>{item.action}</p></section>
              <section><span>RESULT</span><p>{item.result}</p></section>
              <section><span>REFLECTION</span><p>{item.reflection}</p></section>
            </div>
          </article>
        ))}
      </section>
      <section className="leadership-mechanisms">
        <div><span>OPERATING SYSTEM</span><h2>设计管理的五个日常抓手</h2></div>
        <div>
          {mechanisms.map(([title, description], index) => (
            <article key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>
    </main>
  )
}

const resumeAwards = [
  {
    year: '2026',
    title: '深圳市职工“五小”创新成果优秀奖',
    honor: '产业集群优秀创新成果',
    detail: '“虚实智瞳”AR + AI 工业设备巡检及维保解决方案',
    image: awardShenzhenFiveSmall,
    featured: true,
  },
  {
    year: '2025',
    title: 'iFusion AI 创新应用大赛',
    honor: '一等奖',
    detail: 'A事业群工会 · AI 创新应用',
    image: awardIfusionFirst,
    featured: true,
  },
  {
    year: '2025',
    title: 'AI 工具辅助效能提升技能比武',
    honor: '个人赛季军',
    detail: 'A事业群工会',
    image: awardAiToolsThird,
  },
  {
    year: '2025',
    title: '树典范·立标杆·争楷模评优评先',
    honor: '智能创新奖',
    detail: '深圳 A 事业群工会',
    image: awardSmartInnovation,
  },
  {
    year: '2025',
    title: 'FOXCONN ESG',
    honor: '金奖',
    detail: 'ESG 创新实践',
    image: awardEsgGold2025,
  },
  {
    year: '2026',
    title: 'FOXCONN ESG',
    honor: '银奖',
    detail: 'ESG 创新实践',
    image: awardEsgSilver2026,
  },
  {
    year: '2026',
    title: '三化金点子创新创意大赛',
    honor: '优胜奖',
    detail: '创新创意实践',
    image: awardGoldenIdea,
  },
  {
    year: '2024',
    title: '鸿鹄·启航课级主管训练营',
    honor: '结业认证',
    detail: '富士康大学 · 主管能力训练',
    image: awardSupervisorTraining,
  },
] as const

function ResumePage() {
  return (
    <main className="recruiting-page resume-page">
      <RecruitingPageHeader label="RESUME / WEB VERSION" />
      <section className="resume-hero">
        <div>
          <p>张海涛 / AFEE</p>
          <h1>企业级产品体验设计<br />与设计管理</h1>
        </div>
        <div className="resume-contact">
          <a href="tel:17759153261">17759153261</a>
          <a href="mailto:afee0719@gmail.com">afee0719@gmail.com</a>
          <span>深圳</span>
        </div>
      </section>
      <section className="resume-summary">
        <span>PROFILE</span>
        <p>专注制造业与企业级平台体验设计，覆盖复杂工作流、Design System、工业可视化、AI 辅助设计与跨端交互。能够从问题定义、信息架构和原型推进到视觉交付、设计评审与资产治理。</p>
      </section>
      <section className="resume-experience">
        <header><span>01</span><h2>工作经历</h2></header>
        {careerTimeline.map((item) => (
          <article key={item.period}>
            <div><strong>{item.period}</strong><h3>{item.org}</h3><span>{item.role}</span></div>
            <ul>{item.tasks.map((task) => <li key={task}>{task}</li>)}</ul>
          </article>
        ))}
      </section>
      <section className="resume-cases">
        <header><span>02</span><h2>代表案例</h2></header>
        <div>
          {projects.slice(0, 3).map((project) => (
            <a href={project.actions[0].href} key={project.number}>
              <span>{project.number} / {project.status}</span>
              <h3>{project.category}</h3>
              <p>{project.summary}</p>
              <small>{project.role}</small>
            </a>
          ))}
        </div>
      </section>
      <section className="resume-awards" aria-labelledby="resume-awards-title">
        <header>
          <span>03</span>
          <div>
            <h2 id="resume-awards-title">荣誉与奖项</h2>
            <p>围绕 AI 创新、工业数字化、ESG 实践与团队管理的阶段性认可。</p>
          </div>
          <strong>2024 — 2026 / 08 ITEMS</strong>
        </header>
        <div className="resume-awards-grid">
          {resumeAwards.map((award) => (
            <article className={`resume-award-card${'featured' in award && award.featured ? ' is-featured' : ''}`} key={`${award.year}-${award.title}`}>
              <figure className="resume-award-media">
                <ZoomableImage src={award.image} alt={`${award.year} ${award.title} ${award.honor}`} />
              </figure>
              <div className="resume-award-copy">
                <div><span>{award.year}</span><b>{award.honor}</b></div>
                <h3>{award.title}</h3>
                <p>{award.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="resume-education">
        <span>04</span><h2>教育背景</h2><p>郑州大学 / 视觉传达专业</p>
      </section>
      <section className="resume-footer-cta">
        <a href="#recruiter">打开招聘者速览</a>
        <a href="#contact">联系我</a>
      </section>
    </main>
  )
}

function RecruiterPage() {
  return (
    <main className="recruiting-page recruiter-page">
      <div className="recruiter-toolbar">
        <nav aria-label="招聘者速览导航">
          <a href="#hero">首页</a>
          <a href="#projects">全部项目</a>
          <a href="#resume">完整简历</a>
          <a href="#contact">联系我</a>
        </nav>
        <button type="button" onClick={() => window.print()}><Printer size={16} />打印 / 保存 PDF</button>
      </div>
      <section className="recruiter-head">
        <div><span>AFEE / 张海涛</span><h1>企业级产品体验设计<br />设计管理</h1></div>
        <p>制造业 IT 产品体验、复杂工作流、设计系统治理、工业可视化与 AI 辅助设计。</p>
      </section>
      <section className="recruiter-proof">
        <article><span>EXPERIENCE</span><strong>2016 — NOW</strong><p>综合职业经历</p></article>
        <article><span>FOCUS</span><strong>2021 — NOW</strong><p>企业产品设计与管理</p></article>
        <article><span>LOCATION</span><strong>SHENZHEN</strong><p>可联系沟通</p></article>
      </section>
      <section className="recruiter-cases">
        <header><span>SELECTED CASES</span><h2>三项代表工作</h2></header>
        {projects.slice(0, 3).map((project) => (
          <article key={project.number}>
            <span>{project.number}</span>
            <div><h3>{project.category}</h3><p>{project.summary}</p></div>
            <div><b>{project.status}</b><small>{project.role}</small></div>
          </article>
        ))}
      </section>
      <section className="recruiter-leadership">
        <span>LEADERSHIP</span>
        <h2>评审机制 · 资产治理 · 跨职能推进</h2>
        <p>用目标、流程、规则和维护机制组织设计工作，让团队对关键决策和交付质量形成共同理解。</p>
      </section>
      <footer className="recruiter-footer">
        <a href="tel:17759153261">17759153261</a>
        <a href="mailto:afee0719@gmail.com">afee0719@gmail.com</a>
      </footer>
    </main>
  )
}

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <span>404 / PAGE NOT FOUND</span>
      <h1>这条路径没有对应内容</h1>
      <p>页面可能已移动，或链接尚未发布。</p>
      <div><a href="#hero">返回首页</a><a href="#projects">查看项目</a></div>
    </main>
  )
}

function FloatingNavigation() {
  const [docked, setDocked] = useState(false)
  const [showQr, setShowQr] = useState(false)

  useEffect(() => {
    let frame = 0

    const updateDocked = () => {
      frame = 0
      const hero = document.getElementById('hero')
      const threshold = hero ? hero.offsetTop + hero.offsetHeight - 80 : window.innerHeight * 0.9
      setDocked(window.scrollY >= threshold)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(updateDocked)
    }

    updateDocked()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div className={`floating-nav-shell ${docked ? 'is-docked' : ''}`} aria-hidden={!docked}>
        <PortfolioNavigation
          className="floating-nav floating-nav-inline"
          inlineOnMobile
          onContact={() => setShowQr(true)}
        />
      </div>
      <ContactQrModal open={showQr} onClose={() => setShowQr(false)} />
    </>
  )
}

function BackToTopButton({ scrollTarget }: { scrollTarget?: Window | null }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frame = 0
    const targetWindow = scrollTarget ?? window

    const updateVisible = () => {
      frame = 0
      const hero = targetWindow.document.getElementById('hero')
      const threshold = hero ? hero.offsetTop + hero.offsetHeight - 80 : targetWindow.innerHeight * 0.9
      setVisible(targetWindow.scrollY >= threshold)
    }

    const onScroll = () => {
      if (frame) return
      frame = targetWindow.requestAnimationFrame(updateVisible)
    }

    updateVisible()
    const deferredUpdate = targetWindow.setTimeout(updateVisible, 80)
    targetWindow.addEventListener('scroll', onScroll, { passive: true })
    targetWindow.addEventListener('resize', onScroll)
    targetWindow.addEventListener('hashchange', onScroll)

    return () => {
      targetWindow.clearTimeout(deferredUpdate)
      targetWindow.removeEventListener('scroll', onScroll)
      targetWindow.removeEventListener('resize', onScroll)
      targetWindow.removeEventListener('hashchange', onScroll)
      if (frame) targetWindow.cancelAnimationFrame(frame)
    }
  }, [scrollTarget])

  return (
    <button
      className={`back-to-top-button ${visible ? 'is-visible' : ''}`}
      type="button"
      onClick={() => (scrollTarget ?? window).scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
    >
      <ArrowUp size={20} strokeWidth={2.4} />
    </button>
  )
}

function ProjectDetailShell({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <BackToTopButton />
    </>
  )
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (!['#hero', '#projects', '#contact'].includes(hash)) return

    const frame = window.requestAnimationFrame(() => {
      if (hash === '#hero') {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
        return
      }

      document.querySelector(hash)?.scrollIntoView({ block: 'start' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [hash])

  useEffect(() => {
    const pageRoutes = [
      '#about',
      '#ability',
      '#leadership',
      '#resume',
      '#recruiter',
      '#wukong-device',
      '#adesign-platform',
      '#b-icon-library',
      '#digital-twin-park',
      '#xiaomi-cockpit',
      '#enterprise-component-system',
    ]
    if (!pageRoutes.includes(hash)) return

    const frame = window.requestAnimationFrame(() => window.scrollTo({ top: 0 }))
    return () => window.cancelAnimationFrame(frame)
  }, [hash])

  useEffect(() => {
    const routeTitles: Record<string, string> = {
      '#about': 'About | AFEE Portfolio',
      '#ability': 'Ability | AFEE Portfolio',
      '#leadership': 'Leadership | AFEE Portfolio',
      '#resume': 'Resume | AFEE Portfolio',
      '#recruiter': 'Recruiter View | AFEE Portfolio',
      '#wukong-device': '悟空智能点检 | AFEE Portfolio',
      '#adesign-platform': 'ADesign Platform | AFEE Portfolio',
      '#b-icon-library': 'B端图标库 | AFEE Portfolio',
      '#digital-twin-park': '厂区数字孪生运营平台 | AFEE Portfolio',
      '#xiaomi-cockpit': '小米智能驾舱概念设计 | AFEE Portfolio',
      '#enterprise-component-system': '企业级B端组件化 | AFEE Portfolio',
    }

    const routeDescriptions: Record<string, string> = {
      '#about': 'AFEE 的职业经历、企业产品设计背景与公开联系方式。',
      '#ability': 'AFEE 在复杂系统、协作、设计治理与产品体验方面的能力结构。',
      '#leadership': '通过项目推进与设计资产治理案例，说明 AFEE 的设计领导力与协作机制。',
      '#resume': 'AFEE 的网页版简历，包含工作经历、代表项目、荣誉奖项、教育背景与联系方式。',
      '#recruiter': '面向招聘方的 AFEE 作品集速览，集中展示代表项目、职责与设计领导力。',
      '#wukong-device': '悟空 AR 智能点检案例：任务接收、路径导航、设备识别与异常协作工作流。',
      '#adesign-platform': 'ADesign 企业 AIGC 设计平台案例：规范、组件、模板与设计资产协作。',
      '#b-icon-library': '面向企业级业务域的 B 端图标库与使用规范案例。',
      '#digital-twin-park': '厂区数字孪生运营平台案例：园区总览、设备监控、告警与能耗信息架构。',
      '#xiaomi-cockpit': '小米智能驾舱休息模式概念设计，覆盖场景联动与安全条件。',
      '#enterprise-component-system': '企业级 B 端组件体系案例：Token、基础组件、业务组件与页面模板。',
    }

    const knownHash = ['', '#hero', '#projects', '#contact', ...Object.keys(routeTitles)].includes(hash) || hash.startsWith('#adesign-')
    const isUnknownRoute = !['/', '/index.html'].includes(window.location.pathname) || !knownHash
    const title = isUnknownRoute
      ? '404 | AFEE Portfolio'
      : hash.startsWith('#adesign-')
      ? routeTitles['#adesign-platform']
      : routeTitles[hash] ?? 'AFEE | Enterprise Experience Design Portfolio'
    const description = isUnknownRoute
      ? '该页面不存在。返回 AFEE 作品集首页或查看精选案例。'
      : hash.startsWith('#adesign-')
      ? routeDescriptions['#adesign-platform']
      : routeDescriptions[hash] ?? 'AFEE 的企业级产品体验设计作品集，聚焦复杂系统、工业数字化、Design System 与 AI 辅助工作流。'
    const descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')

    document.title = title
    if (descriptionMeta) descriptionMeta.content = description
    if (ogTitle) ogTitle.content = title
    if (ogDescription) ogDescription.content = description
  }, [hash])

  if (!['/', '/index.html'].includes(window.location.pathname)) {
    return <NotFoundPage />
  }

  if (hash === '#wukong-device') {
    return <ProjectDetailShell><WukongProjectPage /></ProjectDetailShell>
  }

  if (hash === '#ability') {
    return <ProjectDetailShell><AbilityPage /></ProjectDetailShell>
  }

  if (hash === '#about') {
    return <ProjectDetailShell><AboutPage /></ProjectDetailShell>
  }

  if (hash === '#leadership') {
    return <ProjectDetailShell><LeadershipPage /></ProjectDetailShell>
  }

  if (hash === '#resume') {
    return <ProjectDetailShell><ResumePage /></ProjectDetailShell>
  }

  if (hash === '#recruiter') {
    return <RecruiterPage />
  }

  if (hash.startsWith('#adesign-')) {
    return <ProjectDetailShell><ADesignPlatformPage /></ProjectDetailShell>
  }

  if (hash === '#b-icon-library') {
    return (
      <ProjectDetailShell>
        <DesignAssetCasePage
          label="B-END ICON LIBRARY CASE"
          title="B端图标库"
          subtitle="Icon Library"
          description="面向企业级 B 端场景沉淀图标规范，覆盖办公协同、人力资源、财务管理、项目生产、系统运维等业务域。"
          image={bIconLibraryCase}
        />
      </ProjectDetailShell>
    )
  }

  if (hash === '#digital-twin-park') {
    return <ProjectDetailShell><DigitalTwinProjectPage /></ProjectDetailShell>
  }

  if (hash === '#xiaomi-cockpit') {
    return <ProjectDetailShell><XiaomiCockpitProjectPage /></ProjectDetailShell>
  }

  if (hash === '#enterprise-component-system') {
    return <ProjectDetailShell><EnterpriseComponentProjectPage /></ProjectDetailShell>
  }

  const homeRoutes = ['', '#hero', '#projects', '#contact']
  if (!homeRoutes.includes(hash)) {
    return <NotFoundPage />
  }

  return (
    <main className="app-shell">
      <FloatingNavigation />
      <BackToTopButton />
      <HomeHero />
      <ProofStrip />
      <ProjectsSection />
      <LeadershipSummary />
      <ContactSection />
    </main>
  )
}
