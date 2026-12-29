'use client'
import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

// A trefoil swept with rings of particles. Compute the tube once in object space.
function trefoil() {
  const points = []
  const tau = 2 * Math.PI
  const { sin, cos, hypot } = Math
  for (let i = 0; i < 420; i++) {
    const t = (i * tau) / 420
    const x = sin(t) + 2 * sin(2 * t),
      y = cos(t) - 2 * cos(2 * t),
      z = -sin(3 * t)
    const dx = cos(t) + 4 * cos(2 * t),
      dy = -sin(t) + 4 * sin(2 * t),
      dz = -3 * cos(3 * t)
    const l = hypot(dx, dy),
      h = hypot(l, dz)
    for (let j = 0; j < 84; j++) {
      const a = (j * tau) / 84 + t * 2
      const u = cos(a),
        v = sin(a)
      const nx = (-dy * u - (dx * dz * v) / h) / l,
        ny = (dx * u - (dy * dz * v) / h) / l,
        nz = (v * l) / h
      const r = 0.72 + 0.07 * sin(5 * t + a * 3)
      points.push({
        x: x + nx * r,
        y: y + ny * r,
        z: z + nz * r,
        nx,
        ny,
        nz,
        i,
        j,
      })
    }
  }
  return points
}

export default function Knot() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const stopped = useRef(false)
  const resume = useRef(() => {})
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext('2d')!
    const points = trefoil()
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    function preference() {
      stopped.current = motion.matches
      setPaused(stopped.current)
    }
    preference()
    motion.addEventListener('change', preference)
    let time = 0,
      last = 0,
      frame = 0,
      visible = false,
      hover = 0,
      tilt = 0
    let colors: string[] = []
    function updatePalette() {
      colors = getComputedStyle(el)
        .getPropertyValue('--particles')
        .trim()
        .split(/\s+/)
      ctx.globalCompositeOperation =
        document.documentElement.dataset.theme === 'light'
          ? 'multiply'
          : 'lighter'
      render()
    }
    const palette = new MutationObserver(updatePalette)
    palette.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    function render() {
      const s = el.width / 8.75
      ctx.setTransform(s, 0, 0, s, el.width / 2, el.height * 0.49)
      ctx.clearRect(-5, -5, 10, 10)
      const ax = 0.34 + 0.24 * Math.sin(time * 0.32),
        ay = 0.3 * Math.sin(time * 0.37) + tilt,
        az = -0.36 + 0.18 * Math.sin(time * 0.29)
      const a = Math.cos(ax),
        b = Math.sin(ax),
        c = Math.cos(ay),
        d = Math.sin(ay)
      ctx.rotate(az)
      for (const p of points) {
        const normal = d * p.nx + c * (b * p.ny + a * p.nz)
        if (normal < -0.08) continue
        const z = b * p.y + a * p.z,
          depth = d * p.x + c * z
        const zoom = 1 + depth * 0.048
        const x = (c * p.x - d * z) * zoom,
          y = (a * p.y - b * p.z) * zoom
        const pulse = Math.cos(p.i * 0.075 - time * 1.6 + p.j * 0.075)
        const hot = p.j % 7 === 0
        const light =
          2.1 + depth * 1.15 + normal * 0.65 + pulse * 0.65 + (hot ? 1 : 0)
        const size = (hot ? 0.031 : 0.021) * zoom * (1 + 0.14 * pulse)
        ctx.fillStyle = colors[Math.min(6, Math.max(0, Math.floor(light)))]
        ctx.fillRect(x - size / 2, y - size / 2, size, size)
      }
    }
    function tick(now: number) {
      if (!visible || stopped.current) return
      frame = requestAnimationFrame(tick)
      if (now - last < 32) return
      time += Math.min(now - last, 60) / 1000
      last = now
      tilt += (hover - tilt) * 0.06
      render()
    }
    function restart() {
      cancelAnimationFrame(frame)
      tick(performance.now())
    }
    updatePalette()
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      restart()
    })
    observer.observe(el)
    const resize = new ResizeObserver(() => {
      el.width = el.height = Math.round(
        el.clientWidth * Math.min(2, devicePixelRatio),
      )
      updatePalette()
    })
    resize.observe(el)
    el.onpointermove = (e) => {
      hover = (e.offsetX / el.clientWidth - 0.5) * 0.75
    }
    el.onpointerleave = () => {
      hover = 0
    }
    resume.current = restart
    motion.addEventListener('change', restart)

    return () => {
      palette.disconnect()
      observer.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      motion.removeEventListener('change', preference)
      motion.removeEventListener('change', restart)
    }
  }, [])
  return (
    <div className="figure">
      <canvas ref={canvas} aria-hidden="true" />
      <button
        aria-label={paused ? 'Play animation' : 'Pause animation'}
        onClick={() => {
          stopped.current = !paused
          setPaused(!paused)
          resume.current()
        }}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </div>
  )
}
