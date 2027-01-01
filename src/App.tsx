import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Check,
  ChevronLeft, ChevronRight, Copy, Mail, Maximize2, Phone, Printer, Trophy, X, ZoomIn, ZoomOut,
} from 'lucide-react'
import ProjectFan from './ProjectFan'
import arm from './assets/showcase/arm.webp'
import workspace from './assets/showcase/workspace.webp'
import keycap from './assets/showcase/key.webp'
import system from './assets/showcase/system.webp'
import factory from './assets/showcase/factory.webp'
import mobile from './assets/showcase/mobile.webp'
import wide from './assets/showcase/grid-8.webp'
import even from './assets/showcase/grid-6.webp'
import headset from './assets/showcase/headset.webp'
import order from './assets/showcase/order.webp'
import schedule from './assets/showcase/schedule.webp'
import locationView from './assets/showcase/location.webp'
import checkIn from './assets/showcase/check-in.webp'
import wechat from './assets/wechat-qr.jpg'
import awardAiToolsThird from './assets/awards/ai-tools-third.jpg'
import awardEsgGold2025 from './assets/awards/esg-gold-2025.jpg'
import awardEsgSilver2026 from './assets/awards/esg-silver-2026.jpg'
import awardGoldenIdea from './assets/awards/golden-idea.jpg'
import awardIfusionFirst from './assets/awards/ifusion-first.jpg'
import awardShenzhenFiveSmall from './assets/awards/shenzhen-five-small.jpg'
import awardSmartInnovation from './assets/awards/smart-innovation.jpg'
import awardSupervisorTraining from './assets/awards/supervisor-training.jpg'

const phone = '17759153261'
const email = 'afee0719@gmail.com'
const projects = [
  {
    id: 'adesign', name: 'A-Design 企业设计平台', short: 'A-Design', cover: system,
    role: 'UI 团队负责人', scope: '设计系统与原型',
    summary: '产品经理输入需求生成看板，设计师在同一份原型里调整布局，共同验证操作。',
    contribution: '主持设计评审，主导图标跨分类检索、模板原位编辑和 Quick Page 的交互设计。',
    category: 'A-DESIGN　 /　 QUICK PAGE', question: ['同一组数据，', '评审时先看什么？'], preview: '比较两种布局',
    description: '我用 12 栏栅格设计看板。看样本分布时，柱状图占 8 栏。需要同时核对区域排行时，两边各占 6 栏。切换布局时，其他模块保持原位。',
    views: [
      { label: '图表优先  8 : 4', image: wide, focus: '46% 58%', caption: '分布图加宽，柱形之间的间距拉开。' },
      { label: '等宽对照  6 : 6', image: even, focus: '46% 58%', caption: '排行区域加宽，便于比较各区域的差距。' },
    ],
  },
  {
    id: 'wukong', name: '悟空移动巡检', short: '悟空移动巡检', cover: factory,
    role: '双端体验设计', scope: '概念设计',
    summary: '让专家标注随工单传递，主管派单和机修复核时都能对照同一张现场照片。',
    contribution: '设计头显与 PC 端概念原型，串联现场取证、远程标注与主管派单。',
    category: 'WUKONG　 /　 VISION PRO + PC', question: ['主轴有异响，', '机修该查哪里？'], preview: '对照头显与工单',
    description: '仅凭「主轴异响」四个字，机修人员很难判断要检查哪个部件。我让现场照片保留远程专家的标注，连同巡检员的语音记录一起进入工单。',
    views: [
      { label: '头显标注', image: headset, focus: '54% 39%', caption: '专家圈出轴承盖，巡检员确认异常等级。' },
      { label: 'PC 端派单', image: order, focus: '44% 46%', caption: '主管对照原图标注和语音记录，选择维修组。' },
    ],
  },
  {
    id: 'pocket', name: '爱口袋 6.0', short: '爱口袋 6.0', cover: mobile,
    role: '移动端体验设计', scope: '员工服务',
    summary: '比较三种班表布局后，我把打卡键放在上下班时间之间，方便员工核对当天班次。',
    contribution: '负责信息架构、交互与视觉设计。比较三种班表布局，设计定位等待和识别失败后的重试流程。',
    category: 'IPOCKET 6.0　 /　 MOBILE', question: ['已经到岗，', '现在能打卡吗？'], preview: '查看打卡流程',
    description: '员工到岗后，最关心自己是否在考勤范围内。我缩小地图，把原先藏在地址末尾的提示移到打卡键上方。定位完成后才能打卡，人脸识别失败可以原地重试。',
    views: [
      { label: '查班次', image: schedule, focus: '0% 47%', caption: '把打卡键放在两个时刻之间，先核对班次。' },
      { label: '确认位置', image: locationView, focus: '50% 48%', caption: '确认已在考勤范围内，再发起打卡。' },
      { label: '确认结果', image: checkIn, focus: '100% 47%', caption: '核对打卡时间，查看当天的考勤记录。' },
    ],
  },
]

const sections = ['hero', 'about', 'projects', 'contact']

function Navigation({ resume }: { resume: boolean }) {
  const bar = useRef<HTMLElement>(null)
  const [current, setCurrent] = useState('hero')
  useLayoutEffect(() => {
    const targets = sections.map(id => document.getElementById(id))
    const hero = targets[0]
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    function update() {
      frame = 0
      const y = Math.max(0, scrollY)
      const id = targets.filter(el => el && el.offsetTop <= y + innerHeight * .42).pop()?.id
      setCurrent(resume ? 'resume' : id || 'hero')
      bar.current?.classList.toggle('solid', y > 40 || resume)
      if (hero) hero.style.setProperty('--push', String(reduce.matches ? 0 : Math.min(1, y / hero.offsetHeight)))
    }
    function queue() { if (!frame) frame = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    reduce.addEventListener('change', queue)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
      reduce.removeEventListener('change', queue)
    }
  }, [resume])

  return (
    <>
      <header ref={bar} className="masthead">
        <div className="frame top">
          <a className="brand" href="#hero" aria-label="张海涛 AFEE 首页"><b>AFEE</b><span>张海涛</span></a>
          <nav aria-label="主导航">
            {[['hero','首页'],['about','个人简介'],['projects','代表项目'],['resume','简历']].map(([id,label]) =>
              <a key={id} href={'#' + id} aria-label={label} aria-current={id === current ? 'location' : undefined}>{label.length === 4 ? <><span className="wide-label">{label.slice(0,2)}</span>{label.slice(2)}</> : label}</a>)}
          </nav>
          <a className="reach" href="#contact" aria-current={current === 'contact' ? 'location' : undefined}>联系我 <ArrowUpRight /></a>
        </div>
      </header>
      {!resume && <Pager current={current} />}
    </>
  )
}

function Pager({ current }: { current: string }) {
  const index = Math.max(0, sections.indexOf(current))
  const next = (index + 1) % sections.length
  const label = ['回到顶部', '前往个人简介', '前往代表项目', '前往联系页'][next]
  return (
    <a className="pager" href={'#' + sections[next]} aria-label={`第 ${index + 1} 部分，共 ${sections.length} 部分，${label}`}>
      <b key={current}>0{index + 1}</b>
      <span><i style={{ transform: `scaleX(${(index + 1) / sections.length})` }} /></span>
      <small>0{sections.length}</small>
      {next === 0 ? <ArrowUp /> : <ArrowDown />}
    </a>
  )
}

function About() {
  return (
    <section id="about" className="panel frame" tabIndex={-1} aria-labelledby="name">
      <div className="bio">
        <div className="identity">
          <p className="kicker">ABOUT ME</p>
          <h2 id="name">张海涛 <small>ZHANG HAITAO</small></h2>
          <h3>富士康集团 <i>·</i> UI 设计主管</h3>
          <p className="place">深圳 <i /> 2021.06 — 至今</p>
          <p className="intro">我带领团队设计<strong>制造业数字产品</strong>。梳理跨岗位流程时，我会对照现场人员和接手人的任务，找出交接时容易遗漏的信息。</p>
          <a className="pill" href="#resume">查看完整简历 <ArrowUpRight /></a>
        </div>
        <figure className="workspace" onPointerMove={event => {
          if (event.pointerType !== 'mouse') return
          const frame = event.currentTarget
          const { left, width } = frame.getBoundingClientRect()
          frame.style.setProperty('--spot', (event.clientX - left) / width * 100 + '%')
        }}>
          <img src={workspace} width="1774" height="887" loading="lazy" decoding="async"
            alt="制造业多端工作场景概念示意，头显辅助现场作业，桌面端对照设备状态与趋势，手机端确认任务。" />
          <svg className="rim" viewBox="0 0 800 400" aria-hidden="true">
            <path pathLength="1" d="M186 344Q170 336 167 305Q164 271 188 258C218 242 280 231 326 238Q373 241 359 313Q355 340 339 343" />
            <path pathLength="1" d="M593 103C605 93 607 100 615 99S631 84 637 87S647 97 654 93S665 76 672 76S683 91 693 87L709 75" />
          </svg>
        </figure>
      </div>
      <dl className="expertise">
        <div>
          <dt>跨端任务设计</dt>
          <dd><strong>头显</strong>提示当前操作，<strong>桌面端</strong>并排展示影像与设备数据，<strong>手机</strong>保留简短的录入和确认步骤。</dd>
        </div>
        <div>
          <dt>产品方案验证</dt>
          <dd>用原型模拟<strong>中断、失败和重试</strong>，和研发一起确认哪些输入要保留、任务从哪一步恢复。</dd>
        </div>
        <div>
          <dt>设计评审与规范</dt>
          <dd>主持设计评审，把反复出现的交互问题整理成<strong>组件和模板规范</strong>，明确跨端复用的边界。</dd>
        </div>
      </dl>
      <div className="honours">
        <h3><Trophy />荣誉</h3>
        {resumeAwards.slice(0,2).map(a =>
          <a href={a.image} key={a.title} target="_blank" rel="noreferrer"><time>{a.year}</time>{a.title}{a.year === '2025' ? '一等奖' : ''}</a>)}
        <a href="#resume-awards">全部荣誉 <ArrowUpRight /></a>
      </div>
    </section>
  )
}

function Snapshot({ slide }: { slide: typeof projects[number]['views'][number] }) {
  const [zoomed, setZoomed] = useState(false)
  return (
    <button className="inspect" aria-pressed={zoomed} aria-label={'放大界面细节 · ' + slide.label}
      onClick={() => setZoomed(!zoomed)}>
      <img src={slide.image} alt={slide.label + '，' + slide.caption} width="1031" height="670"
        style={{ transformOrigin: slide.focus }} draggable="false" />
      <span>{zoomed ? <ZoomOut /> : <ZoomIn />}</span>
    </button>
  )
}

function Gallery() {
  const viewer = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const [index, setIndex] = useState(0)
  const [view, setView] = useState(0)
  const [opened, setOpened] = useState(false)
  const active = projects[index]
  const slide = active.views[view]

  useLayoutEffect(() => {
    if (opened) viewer.current?.showModal()
  }, [opened])

  function changeProject(delta: number) {
    viewer.current?.scrollTo(0,0)
    setView(0)
    setIndex((index + delta + projects.length) % projects.length)
  }

  return (
    <section className="panel" id="projects" tabIndex={-1} aria-labelledby="works-title">
      <div className="frame works-title">
        <h2 className="display" id="works-title">SELECTED WORK</h2>
        <span>代表项目</span>
      </div>
      <div className="gallery frame">
        {projects.map((project,i) => (
          <article key={project.id} className="project">
            <a id={'work-' + project.id} href={'./cases/' + project.id + '/index.html'}>
              <div className="art">
                <img src={project.cover} alt="" loading="lazy" width="536" height="343" />
                <span style={{ backgroundImage: `url(${project.views[0].image})` }} />
              </div>
              <p className="scope"><span className="num">0{i+1}</span><span><strong>{project.role}</strong>　/　{project.scope}</span></p>
              <h3>{project.name}<ArrowUpRight /></h3>
              <p>{project.summary}</p>
            </a>
            <button className="preview" aria-label={project.preview + ' · 界面预览 · ' + project.name} onClick={event => {
              trigger.current = event.currentTarget
              setIndex(i)
              setView(0)
              setOpened(true)
            }}><Maximize2 />{project.preview}</button>
          </article>
        ))}
      </div>
      <dialog className="viewer" ref={viewer} aria-labelledby="case-name" onKeyDown={event => {
        if (event.key !== 'Tab') return
        const first = event.currentTarget.querySelector<HTMLButtonElement>('.back')
        const last = event.currentTarget.querySelector<HTMLButtonElement>('[aria-selected="true"]')
        if (event.target !== (event.shiftKey ? first : last)) return
        event.preventDefault()
        const next = event.shiftKey ? last : first
        next?.focus()
      }} onClose={() => {
        setOpened(false)
        trigger.current?.focus({ preventScroll: true })
      }}>
        {opened && <div className="frame viewer-frame">
          <div className="viewer-bar">
            <button className="back" onClick={() => viewer.current?.close()}><ArrowLeft />代表项目</button>
            <span id="case-name">{active.name}</span>
            <small>0{index+1}　/　03</small>
            <button className="circle" aria-label="上一个项目" onClick={() => changeProject(-1)}><ChevronLeft /></button>
            <button className="circle" aria-label="下一个项目" onClick={() => changeProject(1)}><ChevronRight /></button>
            <button className="circle close" aria-label="关闭预览" onClick={() => viewer.current?.close()}><X /></button>
          </div>
          <div className="preview-body" key={active.id}>
            <div className="rationale">
              <p className="kicker">{active.category}</p>
              <h2>{active.question[0]}<br />{active.question[1]}</h2>
              <p>{active.description}</p>
              <p className="scope"><span>{active.id === 'pocket' ? '信息架构' : active.role}</span><i />{active.id === 'pocket' ? '交互与视觉设计' : active.scope}</p>
              <a className="pill primary full-case" href={'./cases/' + active.id + '/index.html'}>查看完整案例 <ArrowUpRight /></a>
            </div>
            <div className="comparison">
              <div id="snapshot" data-project={active.id} role="tabpanel" aria-labelledby={'tab-' + view}>
                <Snapshot key={slide.image} slide={slide} />
              </div>
              <div className="compare-bar">
                <div role="tablist" aria-label="切换界面">
                  {active.views.map((item,i) =>
                    <button key={item.label} role="tab" id={'tab-' + i} aria-controls="snapshot" aria-selected={view === i} tabIndex={view === i ? 0 : -1}
                      onClick={() => setView(i)} onKeyDown={e => {
                        const count = active.views.length
                        const next = ({ArrowLeft:(i+count-1)%count,ArrowRight:(i+1)%count,Home:0,End:count-1} as Record<string,number>)[e.key]
                        if (next == null) return
                        e.preventDefault()
                        setView(next)
                        document.getElementById('tab-' + next)?.focus()
                      }}>{item.label}</button>)}
                </div>
                <p key={slide.label} aria-live="polite">{slide.caption}</p>
              </div>
            </div>
          </div>
        </div>}
      </dialog>
    </section>
  )
}

function Home() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const el = entry.target
        const visible = entry.intersectionRatio >= .01
        const scene = el.matches('.camera,.workspace,.keycap')
        if (scene) el.classList.toggle('lit', visible)
        if (!visible) continue
        if (!scene || el.matches('.workspace')) el.classList.add('entered')
        if (!scene) observer.unobserve(el)
      }
    }, { threshold: .01 })
    document.querySelectorAll('.identity,.camera,.workspace,.keycap,.expertise > div,.project,.contact-copy').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <section className="panel" id="hero" aria-labelledby="direction" tabIndex={-1}>
        <div className="camera">
          <div className="lens">
            <img src={arm} width="1920" height="1080" alt="" fetchPriority="high" />
            <svg className="rim" viewBox="0 0 1000 562.5" aria-hidden="true">
              <path pathLength="1" d="M895 0L715 121Q705 128 692 132L600 171" />
              <path pathLength="1" d="M584 267C590 243 700 241 710 266" />
              <path pathLength="1" d="M598 472L602 401Q602 395 610 395L675 390Q683 390 683 398L682 472Q682 481 674 481L601 486Q594 486 594 478" />
            </svg>
            <div className="filaments" aria-hidden="true" />
          </div>
          <ProjectFan projects={projects} />
        </div>
        <div className="frame hero-text">
          <p className="kicker">UI/UX DESIGN <i /> 2026</p>
          <h1 id="direction" className="display">PORTFOLIO</h1>
          <p className="role"><strong>富士康 <em>UI 设计主管</em></strong><i />带队设计跨端产品，服务制造一线</p>
          <div className="actions">
            <a className="pill primary" href="#projects">查看 {projects.length} 个案例 <ArrowDownRight /></a>
            <a href="#resume">个人简历 <ArrowUpRight /></a>
          </div>
        </div>
      </section>
      <About />
      <Gallery />
      <Contact />
    </main>
  )
}

const careerTimeline = [
  {
    period: '2016.03 — 2016.05',
    org: '信阳润氏电商有限公司',
    role: '美工',
    tasks: ['产品精修与版式设计', '产品形象包装与卖点提炼', '店铺主图与详情页设计优化', '宣传海报、画册等物料支持'],
  },
  {
    period: '2016.09 — 2020.09',
    org: '中华人民共和国73123部队',
    role: '机关文书 / 副班长',
    tasks: ['文书命令传达与行动方案辅助', '行政、党建事务沟通与会议记录', '档案、兵器室与部门资产管理'],
  },
  {
    period: '2021.06 — 至今',
    org: '富士康集团 A事业群 IT',
    role: 'UI 设计主管',
    tasks: ['带领团队负责制造业数字产品的交互与视觉设计', '与业务和研发梳理跨岗位流程', '用原型验证关键操作与异常分支', '主持设计评审并维护组件及模板规范'],
  },
] as const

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

function Resume() {
  const awards = resumeAwards.map(award => (
    <li key={award.title + award.year}>
      <time>{award.year}</time>
      <a href={award.image} target="_blank" rel="noreferrer">
        {award.title} · {award.honor} <ArrowUpRight />
        {'featured' in award && <p>{award.detail}</p>}
      </a>
    </li>
  ))
  return (
    <main className="resume frame" id="resume" tabIndex={-1}>
      <aside>
        <p className="kicker">RÉSUMÉ</p>
        <h1>张海涛</h1>
        <h3>富士康集团 · UI 设计主管</h3>
        <p>深圳　/　制造业数字产品与跨端体验设计</p>
        <div className="direct">
          <a href={'mailto:' + email}><Mail />{email}</a>
          <a href={'tel:' + phone}><Phone />177 5915 3261</a>
        </div>
        <p>教育背景</p>
        <strong>郑州大学　/　视觉传达专业</strong>
        <div className="actions">
          <button className="pill paper" onClick={() => window.print()}><Printer />打印 / 保存 PDF</button>
          <a href="#projects">返回作品 <ArrowRight /></a>
        </div>
      </aside>
      <div className="record">
        <section>
          <h2>工作经历 <small>EXPERIENCE</small></h2>
          {[...careerTimeline].reverse().map((item,i) =>
            <article key={item.period}>
              <time>{item.period}</time>
              <div>
                <h3>{item.org}　/　{item.role}</h3>
                <p className={i ? 'detail' : ''}>{item.tasks.join('，')}。</p>
              </div>
            </article>)}
        </section>
        <section>
          <h2>代表项目 <small>SELECTED WORK</small></h2>
          {projects.map(project => (
            <a key={project.id} id={'resume-' + project.id} href={'./cases/' + project.id + '/index.html?from=resume'}>
              <strong>{project.short}</strong><p>{project.contribution}</p><ArrowUpRight />
            </a>
          ))}
        </section>
        <section id="resume-awards" tabIndex={-1}>
          <h2>荣誉与奖项 <small>RECOGNITION</small></h2>
          <ul>{awards.slice(0,2)}</ul>
          <details><summary>其余奖项与认证（{awards.length - 2}）</summary><ul>{awards.slice(2)}</ul></details>
        </section>
      </div>
    </main>
  )
}

function Contact() {
  const qr = useRef<HTMLDialogElement>(null)
  const address = useRef<HTMLAnchorElement>(null)
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (!status) return
    const timeout = setTimeout(() => setStatus(''), 3200)
    return () => clearTimeout(timeout)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('已复制')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(address.current!)
      const selection = getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range)
      setStatus('请手动复制')
    }
  }

  return (
    <footer className="panel" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="keycap" aria-hidden="true">
        <img src={keycap} alt="" width="1920" height="1080" loading="lazy" />
        <svg className="rim" viewBox="0 0 1000 562.5">
          <path pathLength="1" d="M571 312L667 131Q676 111 702 116L896 162Q923 168 911 196L839 386Q832 406 805 400L586 341Q560 335 571 312Z" />
        </svg>
      </div>
      <div className="frame contact-copy">
        <p className="kicker">CONTACT</p>
        <h2 id="contact-title" className="display">LET’S TALK</h2>
        <p className="contact-role"><b>张海涛</b>深圳　/　制造业数字产品与跨端体验设计</p>
        <a className="email" ref={address} href={'mailto:' + email}>{email} <ArrowUpRight /></a>
        <a className="phone" href={'tel:' + phone}>177 5915 3261</a>
        <div className="actions">
          <button className="pill primary copy" aria-live="polite" onClick={copy}>{status || '复制邮箱'}{status === '已复制' ? <Check /> : <Copy />}</button>
          <button className="pill wechat" onClick={() => qr.current?.showModal()}>微信联系 <ArrowUpRight /></button>
          <a href="#resume">查看简历 <ArrowUpRight /></a>
        </div>
      </div>
      <dialog ref={qr} className="qr" aria-label="微信联系" onClick={event => {
        if (event.target === qr.current) qr.current?.close()
      }}>
        <div>
          <button className="close circle" aria-label="关闭" onClick={() => qr.current?.close()}><X /></button>
          <h2>微信联系</h2>
          <img src={wechat} alt="张海涛的微信二维码" loading="lazy" />
          <a href={wechat} target="_blank" rel="noreferrer">查看二维码原图 <ArrowUpRight /></a>
        </div>
      </dialog>
    </footer>
  )
}

export default function App() {
  const [hash, setHash] = useState(location.hash)
  const resume = /^#(ability|leadership|resume|recruiter)/.test(hash)
  useLayoutEffect(() => {
    function route() { setHash(location.hash) }
    window.addEventListener('hashchange', route)
    return () => window.removeEventListener('hashchange', route)
  }, [])

  useLayoutEffect(() => {
    const oldProject = hash === '#wukong-device' ? 'wukong' :
      /^#(adesign-|b-icon-library|enterprise-component-system)/.test(hash) ? 'adesign' : ''
    if (oldProject) {
      location.replace('./cases/' + oldProject + '/index.html')
      return
    }
    document.title = '张海涛 AFEE · ' + (resume ? '网页版简历' : 'PORTFOLIO')
    const target = document.getElementById(hash.slice(1))
    if (target) {
      target.scrollIntoView({ block: 'start', behavior: hash.includes('-') || resume ? 'instant' : 'auto' })
      target.focus({ preventScroll: true })
    } else if (hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [hash, resume])

  return (
    <>
      <Navigation resume={resume} />
      {resume ? <Resume /> : <Home />}
    </>
  )
}
