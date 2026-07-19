import { useEffect, useRef, useState } from 'react'

const AUDIO_SRC = '/audio/vattenkrig-simon-j-berger.m4a'

export default function AudiobookTrailer() {
  const panelRef = useRef(null)
  const audioRef = useRef(null)
  const canvasRef = useRef(null)
  const rafRef = useRef(0)
  const playingRef = useRef(false)
  const inViewRef = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    playingRef.current = playing
  }, [playing])

  useEffect(() => {
    const audio = audioRef.current
    const canvas = canvasRef.current
    if (!audio || !canvas) return undefined

    const ctx2d = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = (t) => {
      const { width, height } = canvas.getBoundingClientRect()
      ctx2d.clearRect(0, 0, width, height)

      const active = playingRef.current
      const amp = active ? 22 : 7
      const speed = active ? 0.0042 : 0.0018

      const layers = [
        { color: 'rgba(61, 143, 173, 0.9)', width: 2, freq: 0.022, phase: 0 },
        { color: 'rgba(61, 143, 173, 0.35)', width: 1.5, freq: 0.035, phase: 1.2 },
        { color: 'rgba(196, 163, 90, 0.35)', width: 1.25, freq: 0.014, phase: 2.1 },
      ]

      layers.forEach((layer, index) => {
        ctx2d.beginPath()
        for (let x = 0; x <= width; x += 1.5) {
          const y =
            height / 2 +
            Math.sin(x * layer.freq + t * speed + layer.phase) *
              (amp * (1 - index * 0.18)) +
            Math.sin(x * layer.freq * 0.45 + t * speed * 1.4) *
              (amp * 0.35)
          if (x === 0) ctx2d.moveTo(x, y)
          else ctx2d.lineTo(x, y)
        }
        ctx2d.strokeStyle = layer.color
        ctx2d.lineWidth = layer.width
        ctx2d.lineJoin = 'round'
        ctx2d.stroke()
      })
    }

    const loop = (t) => {
      draw(t)
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    const tryPlay = async () => {
      try {
        if (audio.ended) audio.currentTime = 0
        await audio.play()
        setPlaying(true)
        setBlocked(false)
      } catch {
        setPlaying(false)
        setBlocked(true)
      }
    }

    const pauseAudio = () => {
      audio.pause()
      setPlaying(false)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting
        if (entry.isIntersecting) tryPlay()
        else pauseAudio()
      },
      { threshold: 0.45 },
    )

    if (panelRef.current) observer.observe(panelRef.current)

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onEnded = () => setPlaying(false)

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafRef.current)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
      pauseAudio()
    }
  }, [])

  const handleToggle = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) {
      audio.pause()
      return
    }
    try {
      await audio.play()
      setBlocked(false)
    } catch {
      setBlocked(true)
    }
  }

  return (
    <div
      ref={panelRef}
      className={`audiobook-trailer${playing ? ' is-playing' : ''}`}
    >
      <canvas
        ref={canvasRef}
        className="trailer-waveform"
        aria-hidden="true"
      />
      <p className="trailer-label">Lyssna på utdrag</p>
      <p className="trailer-name">Simon J Berger</p>
      <p className="trailer-note">
        Känd från tv-serien Exit — nu bakom mikrofonen i Vattenkrig.
      </p>
      <audio ref={audioRef} preload="auto" src={AUDIO_SRC} playsInline>
        Din webbläsare stödjer inte ljuduppspelning.
      </audio>
      <button
        type="button"
        className="btn btn-secondary trailer-toggle"
        onClick={handleToggle}
        aria-pressed={playing}
      >
        {playing ? 'Pausa' : blocked ? 'Tryck för att spela' : 'Spela'}
      </button>
      <a href="#kop" className="btn btn-primary">
        Hitta boken
      </a>
    </div>
  )
}
