import { useState } from 'react'
import { ArrowRight, Check, CheckCircle2, ChevronRight, ClipboardCheck, Eye, FileText, Hand, Layers3, MapPin, MessageCircle, RotateCcw, ScanLine, ShieldCheck, TriangleAlert, Wifi, WifiOff } from 'lucide-react'
import workshop from './assets/optimized/wukong-vision-workshop.jpg'
import './wukong-vision.css'

const chapters = [
  ['problem', '问题分析'], ['flow', '交互方案'], ['system', '系统规范'], ['screens', '最终页面'], ['validation', '验证计划'],
] as const

const screens = [
  { label: '任务概览', icon: ClipboardCheck, title: '先确认任务，再进入现场', detail: '任务范围、设备清单与待办数量同屏呈现。进入设备点检前先完成现场条件确认。', action: '进入设备确认' },
  { label: '设备确认', icon: ScanLine, title: '识别是候选，确认才是结果', detail: '设备编号、位置与任务绑定后再显示参数。识别不确定时提供人工选择，避免把错误对象带入后续流程。', action: '确认 CNC-205A' },
  { label: '参数点检', icon: Layers3, title: '一次只做一个明确判断', detail: '把当前检查项、参考范围和数据时间放在同一阅读层；异常始终以文字和图标共同表达。', action: '记录异常并进入协作' },
  { label: '异常协作', icon: MessageCircle, title: '把现场上下文一起交接', detail: '设备、读数、检查项与标注绑定到同一条异常记录，专家在同一上下文中复核，避免重复口述。', action: '生成报告草稿' },
  { label: '报告复核', icon: FileText, title: '有记录，也有明确的下一步', detail: '复核通过项、异常项与待处理责任。未同步的内容保留待同步状态，不提前显示为已完成。', action: '重新体验流程' },
] as const

type ExceptionState = 'normal' | 'offline' | 'unrecognized' | 'tracking'

function InspectionPrototype() {
  const [step, setStep] = useState(0)
  const [exception, setException] = useState<ExceptionState>('normal')
  const [reviewed, setReviewed] = useState(false)
  const [annotated, setAnnotated] = useState(false)
  const current = screens[step]
  const chooseStep = (index: number) => { setStep(index); setException('normal') }
  const blocked = exception === 'unrecognized' || exception === 'tracking'

  return (
    <div className="wk-prototype">
      <div className="wk-screen-tabs" role="tablist" aria-label="Vision Pro 最终页面">
        {screens.map(({ label, icon: Icon }, index) => (
          <button key={label} type="button" role="tab" id={`wk-tab-${index}`} aria-selected={step === index} aria-controls="wk-screen-panel" tabIndex={step === index ? 0 : -1}
            onClick={() => chooseStep(index)} onKeyDown={(event) => {
              let next = index
              if (event.key === 'ArrowRight') next = (index + 1) % screens.length
              else if (event.key === 'ArrowLeft') next = (index + screens.length - 1) % screens.length
              else if (event.key === 'Home') next = 0
              else if (event.key === 'End') next = screens.length - 1
              else return
              event.preventDefault(); chooseStep(next); document.getElementById(`wk-tab-${next}`)?.focus()
            }}><Icon size={18} /><span>{label}</span></button>
        ))}
      </div>
      <div className="wk-stage" id="wk-screen-panel" role="tabpanel" aria-labelledby={`wk-tab-${step}`}>
        <img className="wk-workshop" src={workshop} alt="用于 Vision Pro 点检概念演示的数控设备车间" width="1672" height="941" loading="lazy" decoding="async" />
        <div className="wk-stage-top"><span><ScanLine size={18} /> WUKONG <i>/ visionOS</i></span><span>{exception === 'offline' ? <WifiOff size={16} /> : <Wifi size={16} />} {exception === 'offline' ? '离线预演' : '界面原型 · 演示数据'}</span></div>
        <div className="wk-scene-layout">
          <div className="wk-window" key={step}>
            <div className="wk-window-top"><span><current.icon size={19} />{current.label}</span><small>SMT-A / W6</small></div>
            {blocked ? (
              <div className="wk-recovery" role="status">
                <ScanLine size={36} /><h4>{exception === 'tracking' ? '空间跟踪已暂停' : '未能确认设备'}</h4>
                <p>{exception === 'tracking' ? '已收起空间标注，检查记录保留。重新定位后可继续。' : '请核对设备铭牌，或从任务设备清单中手动选择。'}</p>
                <button className="wk-primary" type="button" onClick={() => { setException('normal'); if (exception === 'unrecognized') setStep(1) }}><RotateCcw size={16} />{exception === 'tracking' ? '重新定位（预演）' : '手动选择 CNC-205A'}</button>
              </div>
            ) : (
              <>
                {step === 0 && <><small className="wk-overline">今日点检任务</small><h4>W6 区设备例行点检</h4><div className="wk-stat-row"><div><b>12</b><span>检查点</span></div><div><b>03</b><span>已完成</span></div><div><b>09</b><span>待点检</span></div></div><div className="wk-device-row"><span className="wk-device-icon"><ScanLine size={24} /></span><div><b>CNC-205A</b><span>下一台设备 / 主轴系统</span></div><ChevronRight size={18} /></div><p className="wk-helper"><ShieldCheck size={16} />站定并确认现场条件后开始点检</p></>}
                {step === 1 && <><small className="wk-overline">候选设备 / 待人工确认</small><h4>CNC-205A</h4><dl className="wk-readings"><div><dt>设备位置</dt><dd>W6 区 · 03 工位</dd></div><div><dt>任务匹配</dt><dd><Check size={15} />已匹配本次任务</dd></div><div><dt>识别依据</dt><dd>设备模型 + 编号复核</dd></div></dl><p className="wk-helper">核对铭牌编号后确认；空间识别不直接替代人工判断。</p></>}
                {step === 2 && <><small className="wk-overline">当前检查项 / 02 OF 04</small><h4>主轴温度复核</h4><div className="wk-temperature"><b>78.6<small> °C</small></b><span><TriangleAlert size={15} />超出演示阈值</span></div><dl className="wk-readings"><div><dt>参考范围（演示）</dt><dd>20–75 °C</dd></div><div><dt>数据时间</dt><dd>{exception === 'offline' ? '09:42:18 · 缓存' : '09:42:18 · 示例'}</dd></div></dl><label className="wk-check"><input type="checkbox" checked={reviewed} onChange={(event) => setReviewed(event.target.checked)} /><span>已核对设备编号与现场读数</span></label></>}
                {step === 3 && <><small className="wk-overline">异常记录 / WK-DEMO-024</small><h4>主轴温度异常</h4><p className="wk-helper">CNC-205A · W6 区 · 78.6 °C</p><div className="wk-expert"><span><MessageCircle size={21} /></span><div><b>设备工程师</b><small>{exception === 'offline' ? '待网络恢复后发起协作' : '协作预演 · 尚未发起真实通话'}</small></div></div><button className="wk-secondary" type="button" aria-pressed={annotated} onClick={() => setAnnotated(!annotated)}><MapPin size={16} />{annotated ? '已附加检查位置' : '附加检查位置'}</button><p className="wk-helper">上下文包含设备、检查项、参数与位置，提交前统一复核。</p></>}
                {step === 4 && <><small className="wk-overline">点检报告 / 草稿</small><h4>本次点检已整理</h4><div className="wk-report-status"><CheckCircle2 size={30} /><span>{exception === 'offline' ? '离线草稿 · 待同步' : '待人工复核'}</span></div><dl className="wk-readings"><div><dt>点检设备</dt><dd>CNC-205A</dd></div><div><dt>待跟进异常</dt><dd>主轴温度 / 1 项</dd></div><div><dt>现场位置标注</dt><dd>{annotated ? '已附加' : '未附加'}</dd></div><div><dt>交接状态</dt><dd>待指派责任人</dd></div></dl></>}
                {exception === 'offline' && <p className="wk-offline" role="status"><WifiOff size={15} />数据为缓存示例，恢复网络后复核再同步。</p>}
                <button className="wk-primary" type="button" disabled={step === 2 && !reviewed} onClick={() => { if (step === 4) { setReviewed(false); setAnnotated(false); chooseStep(0) } else setStep(step + 1) }}>{current.action}<ArrowRight size={16} /></button>
              </>
            )}
          </div>
          {!blocked && <div className="wk-object-anchor" aria-hidden="true"><span className="wk-anchor-icon"><ScanLine size={23} /></span><span><b>CNC-205A</b><small>{step > 0 ? 'W6 · 03 工位' : '任务关联设备'}</small></span></div>}
        </div>
        <div className="wk-stage-bottom"><span><Eye size={16} />目光定位</span><span><Hand size={16} />捏合确认</span><span><ShieldCheck size={16} />环境始终可见</span></div>
      </div>
      <div className="wk-screen-caption"><div aria-live="polite"><small>0{step + 1} / FINAL INTERFACE</small><h3>{current.title}</h3><p>{current.detail}</p></div><label className="wk-state-select">场景状态<select value={exception} onChange={(event) => setException(event.target.value as ExceptionState)}><option value="normal">正常流程</option><option value="offline">弱网 / 离线</option><option value="unrecognized">设备识别失败</option><option value="tracking">空间跟踪丢失</option></select></label></div>
    </div>
  )
}

export default function WukongVisionCase() {
  const jump = (id: string) => document.getElementById(`wk-${id}`)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  return (
    <section className="wk-case" id="wukong-case-body" aria-label="Vision Pro 产品设计案例">
      <nav className="wk-chapter-nav" aria-label="悟空案例章节"><span>WUKONG / CASE 01</span><div>{chapters.map(([id, label], index) => <button type="button" onClick={() => jump(id)} key={id}><small>0{index + 1}</small>{label}</button>)}</div></nav>
      <div className="wk-case-intro wk-inner"><p className="wk-kicker">SPATIAL WORKFLOW / APPLE VISION PRO</p><h2>信息就在眼前。<br /><span>判断留给现场的人。</span></h2><div><p>以原有 AR 点检工作流为基础，将任务、设备与异常记录组织为空间计算体验。让巡检人员在同一上下文中完成“看清、确认、记录、交接”。</p><p className="wk-scope">本章节为 Apple Vision Pro / visionOS 概念拓展，包含设计假设、界面原型与待验证方案；不代表已上线或完成真实用户验证。现场底图为生成示意，页面读数均为演示数据。</p></div></div>

      <section className="wk-band" id="wk-problem"><div className="wk-inner"><header className="wk-section-head"><span className="wk-index">01 / DISCOVER</span><h2>让工作流连续，<br />从找出断点开始。</h2><p>基于原有功能链路提出三项问题假设，后续通过现场走查、任务观察与访谈验证。</p></header>
        <div className="wk-problem-grid">{[
          ['01', '信息切换', '任务在手持端，设备在眼前', '来回对照清单、编号和参数，容易丢失当前检查上下文。', '设计响应', '把设备与当前检查项绑定，关键参数就近呈现。'],
          ['02', '判断负担', '看见了数据，却缺少依据', '参数、参考范围和更新时间分散，难以判断读数是否可用。', '设计响应', '读数 + 范围 + 时间 + 数据状态，组成最小判断单元。'],
          ['03', '交接断层', '异常被记录，现场却没带走', '截图、口述与工单脱节，专家需要重复确认对象和位置。', '设计响应', '用同一异常编号串联设备、位置、证据和责任状态。'],
        ].map(([number, label, title, problem, response, solution]) => <article key={number}><span>{number} / {label}</span><h3>{title}</h3><p>{problem}</p><div><small>{response}</small><p>{solution}</p></div></article>)}</div>
        <div className="wk-role-strip"><b>三个角色，一条任务链</b><p><strong>巡检员</strong>完成当前检查</p><p><strong>设备工程师</strong>复核异常与建议</p><p><strong>班组负责人</strong>分派与追踪闭环</p></div>
      </div></section>

      <section className="wk-band" id="wk-flow"><div className="wk-inner"><header className="wk-section-head"><span className="wk-index">02 / INTERACTION</span><h2>从“打开页面”，<br />到“完成当前一步”。</h2><p>路径预览和现场操作分开。进入点检前站定确认，使用低干扰窗口，并持续保留真实环境。</p></header>
        <ol className="wk-flow">{['领取任务', '确认设备', '逐项点检', '异常协作', '复核交接'].map((label, index) => <li key={label}><small>0{index + 1}</small><strong>{label}</strong><span>{['范围与待办', '编号与位置', '读数与依据', '证据与上下文', '责任与状态'][index]}</span>{index < 4 && <ArrowRight size={18} />}</li>)}</ol>
        <div className="wk-interaction-grid"><article><Eye /><h3>看见，不等于触发</h3><p>目光停留提供轻量高亮；操作由捏合确认。异常提交与报告交接保留复核步骤，避免误触。</p></article><article><Hand /><h3>动作短，反馈明确</h3><p>使用熟悉的选择、滚动和返回。长文本与复杂编辑交给桌面端，降低持续抬手和头部转动。</p></article><article><Layers3 /><h3>环境优先，信息分层</h3><p>常用内容在同一舒适深度，设备标注只做关联提示；主操作区不随头部持续追逐。</p></article></div>
        <div className="wk-decision"><ShieldCheck size={24} /><div><h3>为什么没有采用全视野仪表盘？</h3><p>工业点检的重点是观察真实对象。方案选择小范围、可收起的空间窗口，优先在隔离且可控的停驻场景验证；不把头显作为安全装备或真实行走导航工具。</p></div></div>
      </div></section>

      <section className="wk-band wk-system" id="wk-system"><div className="wk-inner"><header className="wk-section-head"><span className="wk-index">03 / DESIGN SYSTEM</span><h2>有空间感，<br />也有共同的规则。</h2><p>继承 visionOS 原生交互逻辑，再用业务语义统一设备、检查项和异常的表达。</p></header>
        <div className="wk-system-grid"><div className="wk-system-spec"><small>INPUT / TARGET</small><div className="wk-target-example"><span><Check size={25} /></span><b>60 pt</b></div><h3>给目光足够的目标空间</h3><p>按 Apple 指引，控件及其间距共同构成至少 60 pt 的目标空间。网页预演中的 CSS 像素不等同于头显中的角度尺寸。</p></div><div className="wk-system-spec"><small>TYPE / HIERARCHY</small><div className="wk-type-example"><b>当前检查项</b><span>设备读数与参考依据</span><small>时间、来源与辅助信息</small></div><h3>三层阅读优先级</h3><p>采用系统字体和 Dynamic Type 适配思路；主任务、判断信息、辅助状态逐层减弱，正文保持清晰。</p></div><div className="wk-system-spec"><small>COLOR / SEMANTICS</small><div className="wk-swatches"><span><i style={{background:'#1268f5'}} />操作</span><span><i style={{background:'#25855a'}} />通过</span><span><i style={{background:'#a96a05'}} />待复核</span><span><i style={{background:'#c94248'}} />异常</span></div><h3>状态不只依赖颜色</h3><p>颜色、图标和状态文案并用。玻璃材质只用于空间窗口，保证复杂现场背景上的文字可读性。</p></div></div>
        <div className="wk-rules-table" role="table" aria-label="系统状态和恢复规范"><div role="row"><b role="columnheader">状态</b><b role="columnheader">界面响应</b><b role="columnheader">恢复路径</b></div>{[
          ['识别失败', '不展示未经确认的设备参数', '重试 / 手动选择设备'],
          ['数据过期或离线', '显示来源时间与缓存标记', '保留草稿，联网后复核'],
          ['空间跟踪丢失', '收起空间标注，保留检查记录', '重新定位后继续当前步骤'],
          ['提交失败', '保留输入，不显示成功反馈', '重试并核对同一记录编号'],
        ].map(row => <div role="row" key={row[0]}>{row.map(cell => <span role="cell" key={cell}>{cell}</span>)}</div>)}</div>
        <p className="wk-source">平台依据：<a href="https://developer.apple.com/videos/play/wwdc2025/303/" target="_blank" rel="noreferrer">Apple · Design hover interactions for visionOS ↗</a><a href="https://developer.apple.com/videos/play/wwdc2023/10073/" target="_blank" rel="noreferrer">Design for spatial input ↗</a></p>
      </div></section>

      <section className="wk-band wk-final" id="wk-screens"><div className="wk-inner"><header className="wk-section-head"><span className="wk-index">04 / FINAL INTERFACES</span><h2>一套界面，<br /><span>贯穿完整的点检任务。</span></h2><p>从任务接收到报告复核，保留同一个设备上下文。以下为可操作的网页原型，用于审阅方案与异常恢复逻辑。</p></header><InspectionPrototype /></div></section>

      <section className="wk-band" id="wk-validation"><div className="wk-inner"><header className="wk-section-head"><span className="wk-index">05 / NEXT VALIDATION</span><h2>设计交付之后，<br />还有需要验证的答案。</h2><p>不预设提效数字。用同一组任务对比原流程与空间方案，记录真实结果后再决定是否进入现场试点。</p></header><div className="wk-validation-grid">{[
          ['能否顺利完成', '观察首次完成率、完成时间、错误设备确认与求助次数。'],
          ['是否足够舒适', '检查目光定位、长文本阅读、持续操作疲劳和环境遮挡。'],
          ['异常能否恢复', '覆盖弱网、识别失败、跟踪丢失、重复提交与中断恢复。'],
        ].map(([title, copy]) => <article key={title}><CheckCircle2 size={21} /><h3>{title}</h3><p>{copy}</p></article>)}</div><p className="wk-scope">实施依赖：SwiftUI / RealityKit / ARKit 能力验证、设备数据接口、对象识别、账号权限与工单系统联调。摄像头、空间数据与共享能力需结合系统权限、可用 API 和部署条件核验；本网页未接入真实设备或远程服务。</p></div></section>
    </section>
  )
}
