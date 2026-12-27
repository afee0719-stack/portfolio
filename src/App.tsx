import { useLayoutEffect, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUp, ArrowUpRight, Mail, Printer } from 'lucide-react'
import Vortex from './Vortex'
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

const email = 'afee0719@gmail.com'
const projects = [
  {
    id: 'wukong', name: '悟空移动巡检', cover: wukong, preview: inspection,
    type: '头显巡检与工单派发 · Vision Pro / PC', role: '双端体验设计',
    summary: '巡检员在头显里标注异常，主管在工单里就能看到要复核的部位。',
  },
  {
    id: 'adesign', name: 'A-Design 企业设计平台', cover: adesign, preview: quickPage,
    type: '图标库、模板编辑与 Quick Page · Web', role: 'UI 团队负责人',
    summary: '把图标检索、模板改稿和交互原型制作放到同一个设计平台。',
  },
  {
    id: 'pocket', name: '爱口袋 6.0', cover: pocket, preview: attendance,
    type: '员工查班与考勤体验改版 · 移动端', role: '信息架构、交互与视觉设计',
    summary: '把班次放在打卡入口旁，员工上班前能核对时间，打卡后能查到记录。',
  },
]

function Header({ resume }: { resume: boolean }) {
  return (
    <header className="masthead frame">
      <a className="brand" href="#hero"><strong>AFEE</strong><span>张海涛</span></a>
      <nav aria-label="主导航">
        <a href="#projects">{resume ? '返回项目' : '代表项目'}</a>
        <a href="#resume" aria-current={resume ? 'page' : undefined}>关于与简历</a>
        <a href="#contact" className="contact-link"><Mail size={16} />联系我</a>
      </nav>
    </header>
  )
}

function Home() {
  return (
    <main>
      <section className="intro" aria-labelledby="direction">
        <Vortex />
        <div className="frame intro-copy">
          <p className="eyebrow" lang="en"><i /> PORTFOLIO <span>2026</span></p>
          <h1 id="direction">企业产品体验设计<br /><em>&amp;</em> 设计管理</h1>
          <p className="bio">我是张海涛，富士康 UI 设计主管。<br />专注工业巡检、设计工具与员工服务体验。</p>
          <a className="explore" href="#projects"><span><ArrowDown size={18} /></span>浏览项目</a>
        </div>
      </section>
      <section className="frame works" id="projects" tabIndex={-1} aria-label="代表项目">
        <div className="gallery">
          {projects.map((project, i) => (
            <a key={project.id} id={'work-' + project.id} className="project" href={'./cases/' + project.id + '/index.html'}>
              <h2><span>0{i + 1}</span>{project.name}<ArrowUpRight size={21} /></h2>
              <div className="art">
                <img src={project.cover} alt="" />
                <img className="product" width="1080" height="608" src={project.preview} alt="" loading="lazy" />
              </div>
              <p>{project.type}</p>
            </a>
          ))}
        </div>
      </section>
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
    <main className="resume frame">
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

function Footer() {
  return (
    <footer id="contact" className="frame" tabIndex={-1}>
      <div className="reach">
        <h2>联系我 <ArrowDownRight size={22} /></h2>
        <a href={'mailto:' + email}>{email}</a>
      </div>
      <div className="credits">
        <span>© 2026 AFEE · 张海涛</span>
        <a href="#resume">关于与简历 <ArrowUpRight size={16} /></a>
        <a href="#hero" aria-label="返回首页顶部"><ArrowUp size={19} /></a>
      </div>
    </footer>
  )
}

export default function App() {
  const [hash, setHash] = useState(location.hash)
  const resume = /^#(about|ability|leadership|resume|recruiter)/.test(hash)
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
    document.title = '张海涛 AFEE · ' + (resume ? '关于与简历' : '产品设计作品集')
    const target = document.getElementById(hash.slice(1))
    if (target) {
      target.scrollIntoView({ block: 'start', behavior: hash.includes('-') ? 'instant' : 'auto' })
      target.focus({ preventScroll: true })
    } else if (hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [hash, resume])

  return (
    <div id="hero" className={resume ? 'is-resume' : ''}>
      <Header resume={resume} />
      {resume ? <Resume /> : <Home />}
      <Footer />
    </div>
  )
}
