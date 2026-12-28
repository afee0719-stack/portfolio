import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Download, MessageCircle, Printer, X } from 'lucide-react'
import Vortex from './Vortex'
import factory from './assets/factory.webp'
import portrait from './assets/portrait.webp'
import wechat from './assets/wechat-qr.jpg'
import wukong from './assets/wukong.webp'
import adesign from './assets/adesign.webp'
import pocket from './assets/pocket.webp'
import inspection from './assets/wukong-ui.webp'
import quickPage from './assets/adesign-ui.webp'
import attendance from './assets/pocket-ui.webp'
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
    id: 'wukong', name: '悟空移动巡检', cover: wukong, preview: inspection,
    type: 'Vision Pro 与 PC 端的巡检协作', role: '双端体验设计',
    summary: '巡检员在头显里标注异常，主管在工单里就能看到要复核的部位。',
  },
  {
    id: 'adesign', name: 'A-Design 企业设计平台', cover: adesign, preview: quickPage,
    type: '图标库、模板编辑与 AI 原型工具', role: 'UI 团队负责人',
    summary: '把图标检索、模板改稿和交互原型制作放到同一个设计平台。',
  },
  {
    id: 'pocket', name: '爱口袋 6.0', cover: pocket, preview: attendance,
    type: '员工查班与考勤的移动端改版', role: '信息架构、交互与视觉设计',
    summary: '把班次放在打卡入口旁，员工上班前能核对时间，打卡后能查到记录。',
  },
]

function Navigation({ resume, onChat }: { resume: boolean; onChat: () => void }) {
  return (
    <nav className="dock" aria-label="主导航">
      <a href="#hero" aria-label="AFEE 首页">AFEE</a>
      <a href="#about" aria-label="About 个人简介">ABOUT</a>
      <a href="#projects" aria-label="Work 代表项目">WORK</a>
      <a href="#resume" aria-label="CV 网页版简历" aria-current={resume ? 'page' : undefined}>CV</a>
      <a href="#contact" aria-label="Contact 联系方式">CONTACT</a>
      <button onClick={onChat} aria-label="微信联系" title="微信联系"><MessageCircle /></button>
    </nav>
  )
}

const profile = [
  {
    label: '跨端体验设计',
    detail: '设计 21 个界面，串联头显巡检与 PC 派单。',
    link: '悟空巡检 · 概念设计', href: './cases/wukong/index.html',
  },
  {
    label: '设计管理',
    detail: '带队评审设计方案，统一组件与模板规范。',
    link: 'A-Design 项目', href: './cases/adesign/index.html',
  },
  {
    label: 'AI 创新实践',
    detail: '获 2025 年 iFusion AI 创新应用大赛一等奖。',
    link: '查看获奖证书', href: awardIfusionFirst,
  },
]

function ProfileStudy() {
  return (
    <svg className="studio" viewBox="0 0 600 460" aria-hidden="true">
      <defs>
        <linearGradient id="ink" x1="0" y1="0" x2=".62" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".35" stopColor="#eaf3ff" />
          <stop offset=".67" stopColor="#abbfdc" />
          <stop offset=".93" stopColor="#647fa7" />
          <stop offset="1" stopColor="#accaff" />
        </linearGradient>
        <pattern id="points" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1.15" fill="#c6cbd4" opacity=".21" />
        </pattern>
      </defs>
      <rect width="600" height="460" fill="url(#points)" />
      <g className="glyph">
        <g fill="none" stroke="#9fa7b9" opacity=".38">
          <path d="M26 80H561 M56 380H575 M46 320H561 M281 30L67 427 M444 30L511 427" />
          <path strokeDasharray="4 5" d="M332 20V434 M139 24V428 M490 25V428 M58 257H566" />
        </g>
        <path className="contour" pathLength="1" fill="url(#ink)" fillRule="evenodd" stroke="#488aff" strokeWidth="2"
          d="M93 380L225 135Q253 80 315 80H452L503 380H399L391 320H237L207 380Z M269 257H382L368 150H325Q318 150 314 162Z" />
        <g className="nodes" stroke="#428aff" strokeWidth="2" fill="#f8f9fb">
          <path d="M231 80H399 M203 178L247 92" />
          <circle cx="231" cy="80" r="5" /><circle cx="399" cy="80" r="5" />
          <circle cx="203" cy="178" r="5" /><circle cx="247" cy="92" r="5" />
          {[[225,135],[452,80],[503,380],[399,380],[391,320],[237,320],[207,380],[93,380],[269,257],[382,257],[368,150],[325,150],[314,162]].map(([x,y]) =>
            <rect key={x} x={x - 4} y={y - 4} width="8" height="8" />)}
          <rect className="anchor" x="309" y="74" width="12" height="12" fill="#347bff" stroke="white" />
        </g>
        <path className="pointer" d="M322 89L335 133L342 117L359 113Z" fill="#0b0c0e" stroke="white" strokeWidth="3" strokeLinejoin="round" />
      </g>
      <g className="layers">
        <g stroke="#73adff" strokeDasharray="4 6" opacity=".7">
          <path d="M76 150v181M296 35v182M524 150v181M300 258v180" />
        </g>
        {[2,1,0].map(i => (
          <g key={i} className={'s' + i}>
            <g transform={`translate(300 ${148+i*82}) matrix(.86 .425 -.86 .425 0 0)`}>
              <rect x="-136" y="-136" width="272" height="272" rx="18" fill={['url(#ink)','#2155ccdb','#0b214799'][i]} stroke="#9bcfff" strokeWidth="2" />
              {i === 2 && <rect x="-121" y="-121" width="242" height="242" fill="url(#points)" />}
              {i === 1 && <g fill="#a2c8ff">{[0,1,2,3].map(j => <rect key={j} x={-116+j*60} y="64" width="50" height="50" rx="9" />)}</g>}
              {i === 0 && <>
                <path d="M-111 -86H111M-108 62H104" stroke="#7694c5" strokeWidth="2" />
                {[-108,-94,-80].map(v => <circle key={v} cx={v} cy="-108" r="4.2" fill="#45608a" />)}
                {[58,97,81,127,72,104,51,83].map((v,j) =>
                  <rect key={j} x={-106+27*j} y={62-v} width="17" height={v} rx="4" fill={j === 3 ? '#104ece' : '#4f92ff'} />)}
                <path d="M-105 92H-45 M-18 92H36 M59 92H103" stroke="#6786b6" strokeWidth="10" strokeLinecap="round" />
              </>}
            </g>
          </g>
        ))}
      </g>
      <g className="honour" textAnchor="middle" fill="url(#ink)">
        <text x="300" y="175" fontSize="25" fontWeight="600" letterSpacing="4">iFusion</text>
        <text x="300" y="253" fontSize="62" fontWeight="650">一等奖</text>
        <text x="300" y="300" fontSize="21" letterSpacing="5">2025</text>
      </g>
    </svg>
  )
}

function Home() {
  const [chapter, setChapter] = useState(0)
  const proof = profile[chapter]
  return (
    <main className="journey">
      <section className="cover" id="hero" aria-labelledby="direction" tabIndex={-1}>
        <div className="factory">
          <picture>
            <source media="(max-aspect-ratio: 4/5)" srcSet={portrait} />
            <img src={factory} alt="" fetchPriority="high" />
          </picture>
          <span className="grip" aria-hidden="true" />
        </div>
        <header className="masthead frame">
          <a className="brand" href="#hero"><strong>AFEE</strong><span>张海涛</span></a>
          <a className="skip" href="#projects">查看作品 <ArrowDownRight size={17} /></a>
        </header>
        <div className="headline frame">
          <p className="edition" lang="en">UI/UX DESIGN <i /> 2026</p>
          <h1 id="direction">PORTFOLIO</h1>
          <p className="tagline">企业产品体验设计 <i /> 设计管理</p>
        </div>
      </section>
      <section id="about" tabIndex={-1} aria-labelledby="about-title">
        <div className="profile frame">
          <div className="identity">
            <h2 className="display" id="about-title">ABOUT ME</h2>
            <h3>张海涛 <span>富士康 UI 设计主管</span></h3>
            <p className="role">深圳 <i /> 2021.06 至今 <i /> 郑州大学 · 视觉传达</p>
            <div className="topics" role="group" aria-label="个人经历">
              {profile.map((item, i) => (
                <button key={item.label} aria-pressed={chapter === i} aria-controls="proof">
                  <span>0{i + 1}</span>
                  <strong>{item.label}</strong>
                  <small>{item.detail}</small>
                </button>
              ))}
            </div>
            <div className="profile-actions">
              <a className="action" href="#resume">查看完整简历 <ArrowUpRight size={17} /></a>
              <a className="evidence" id="proof" href={proof.href} target="_blank" rel="noreferrer">
                {proof.link} <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="study" aria-hidden="true">
            <canvas className="fibres" />
            <ProfileStudy />
          </div>
        </div>
      </section>
      <section className="works frame" id="projects" tabIndex={-1} aria-labelledby="project-title">
        <div className="project-intro">
          <h2 className="display" id="project-title">SELECTED WORK</h2>
          <span className="endpoint" aria-hidden="true" />
        </div>
        <div className="gallery">
          {projects.map((project, i) => (
            <a key={project.id} id={'work-' + project.id} className="project" href={'./cases/' + project.id + '/index.html'}>
              <div className="art">
                <img src={project.cover} alt="" loading="lazy" />
                <img className="product" width="1080" height="608" src={project.preview} alt="" loading="lazy" />
              </div>
              <h3><span>0{i + 1}</span>{project.name}<ArrowUpRight size={21} /></h3>
              <p>{project.type}</p>
            </a>
          ))}
        </div>
      </section>
      <Vortex onChapter={setChapter} />
    </main>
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
        {award.title} · {award.honor} <ArrowUpRight size={16} />
        {'featured' in award && <p>{award.detail}</p>}
      </a>
    </li>
  ))
  return (
    <main className="resume frame" id="resume" tabIndex={-1}>
      <div className="resume-top">
        <h1>张海涛 <span>AFEE</span></h1>
        <button type="button" onClick={() => window.print()}><Printer size={17} />打印 / 保存 PDF</button>
      </div>
      <p>UI 设计主管 · 企业产品体验设计与设计管理</p>
      <p>深圳　<a href={'mailto:' + email}>{email}</a></p>
      <section>
        <h2>工作经历</h2>
        <div>
          {[...careerTimeline].reverse().map(item => (
            <article key={item.period}>
              <time>{item.period}</time>
              <h3>{item.org} · {item.role}</h3>
              <p>{item.tasks.join('，')}。</p>
            </article>
          ))}
        </div>
      </section>
      <section>
        <h2>代表项目</h2>
        <div>
          {projects.map(project => (
            <a key={project.id} id={'resume-' + project.id} href={'./cases/' + project.id + '/index.html?from=resume'}>
              <h3>{project.name} <ArrowUpRight size={18} /></h3>
              <p>{project.role}　{project.summary}</p>
            </a>
          ))}
        </div>
      </section>
      <section>
        <h2>荣誉与奖项</h2>
        <div>
          <ul>{awards.slice(0, 2)}</ul>
          <details>
            <summary>其余奖项与认证（{awards.length - 2}）</summary>
            <ul>{awards.slice(2)}</ul>
          </details>
        </div>
      </section>
      <section><h2>教育背景</h2><p>郑州大学 · 视觉传达专业</p></section>
    </main>
  )
}

function Footer({ onChat }: { onChat: () => void }) {
  return (
    <footer id="contact" tabIndex={-1}>
      <h2 className="display">CONTACT</h2>
      <a href={'tel:' + phone}>{phone}</a>
      <a href={'mailto:' + email}>{email}</a>
      <div className="contact-actions">
        <button className="action" onClick={onChat}><MessageCircle size={18} />微信联系</button>
        <a className="action" href="#resume">查看网页版简历 <ArrowUpRight size={18} /></a>
      </div>
    </footer>
  )
}

export default function App() {
  const [hash, setHash] = useState(location.hash)
  const resume = /^#(ability|leadership|resume|recruiter)/.test(hash)
  const qr = useRef<HTMLDialogElement>(null)
  const showChat = () => qr.current?.showModal()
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
      <Navigation resume={resume} onChat={showChat} />
      {resume ? <Resume /> : <Home />}
      <Footer onChat={showChat} />
      <dialog ref={qr} aria-label="微信联系" onClick={event => {
        if (event.target === qr.current) qr.current?.close()
      }}>
        <div>
          <button className="close" aria-label="关闭" onClick={() => qr.current?.close()}><X size={20} /></button>
          <h2>微信联系</h2>
          <img src={wechat} alt="张海涛的微信二维码" loading="lazy" />
          {location.protocol === 'file:'
            ? <a href={wechat} target="_blank" rel="noreferrer"><ArrowUpRight size={16} /> 查看二维码原图</a>
            : <a href={wechat} download="AFEE-WeChat.jpg"><Download size={16} /> 保存二维码</a>}
        </div>
      </dialog>
    </>
  )
}
