import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import desktopVideo from './assets/optimized/earth-desktop.mp4'
import mobileVideo from './assets/optimized/earth-mobile.mp4'
import poster from './assets/optimized/earth-poster.jpg'

export default function HeroEarth() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const toggleRef = useRef(() => {})
  const reduceMotion = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const [hasFrame, setHasFrame] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const source = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches ? mobileVideo : desktopVideo
    let disposed = false
    let visible = true
    let activated = false
    let wantsMotion = !reduceMotion && !connection?.saveData
    let blocked = false
    setHasFrame(false)
    setPlaying(false)
    video.muted = true
    video.defaultMuted = true

    const play = () => {
      if (!visible || document.hidden || !wantsMotion || !activated) return
      if (!video.getAttribute('src')) video.src = source
      void video.play().catch(() => {
        if (disposed) return
        blocked = true
        setPlaying(false)
      })
    }
    const syncPlayback = () => {
      if (visible && !document.hidden && wantsMotion) play()
      else video.pause()
    }
    const onPlaying = () => { blocked = false; setHasFrame(true); setPlaying(true) }
    const onPause = () => setPlaying(false)
    const onError = () => { setHasFrame(false); setPlaying(false) }
    const retryOnGesture = (event: PointerEvent) => {
      if (blocked && !(event.target as Element)?.closest('.hero-motion-toggle')) play()
    }
    toggleRef.current = () => {
      if (!video.paused) {
        wantsMotion = false
        video.pause()
      } else {
        wantsMotion = true
        activated = true
        if (video.error) video.load()
        play()
      }
    }

    // A decoded frame, not canplay alone, is required before revealing the video.
    video.addEventListener('playing', onPlaying)
    video.addEventListener('pause', onPause)
    video.addEventListener('error', onError)
    video.addEventListener('canplay', syncPlayback)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncPlayback()
    }, { threshold: 0.01 })
    observer.observe(video)
    const timer = window.setTimeout(() => { activated = wantsMotion; syncPlayback() }, 350)
    document.addEventListener('visibilitychange', syncPlayback)
    document.addEventListener('pointerdown', retryOnGesture, { passive: true })
    window.addEventListener('pageshow', syncPlayback)

    return () => {
      disposed = true
      window.clearTimeout(timer)
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
      document.removeEventListener('pointerdown', retryOnGesture)
      window.removeEventListener('pageshow', syncPlayback)
      video.removeEventListener('playing', onPlaying)
      video.removeEventListener('pause', onPause)
      video.removeEventListener('error', onError)
      video.removeEventListener('canplay', syncPlayback)
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
  }, [reduceMotion])

  return (
    <div className="hero-earth" data-playing={playing}>
      <img className="hero-earth-poster" src={poster} width="1280" height="724" alt="" aria-hidden="true" fetchPriority="high" />
      <video ref={videoRef} className={`hero-earth-video ${hasFrame ? 'has-frame' : ''}`} poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} disablePictureInPicture />
      <button className="hero-motion-toggle" type="button" onClick={() => toggleRef.current()} aria-label={playing ? '暂停背景动画' : '播放背景动画'}>
        {playing ? <Pause size={15} /> : <Play size={15} />}
        <span className="hero-motion-tooltip" role="tooltip">{playing ? '暂停背景动画' : '播放背景动画'}</span>
      </button>
    </div>
  )
}
