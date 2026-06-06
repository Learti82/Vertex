import { useEffect, useState } from 'react'
import ModalShell from './ModalShell'
import { useUI } from '../../context/UIContext'
import { Play } from '../Icons'
import { img } from '../../lib/images'

export default function DemoModal() {
  const { closeModal } = useUI()
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 0.6))
    }, 60)
    return () => clearInterval(id)
  }, [playing])

  return (
    <ModalShell onClose={closeModal} maxWidth={800} padded={false}>
      <div
        className="relative aspect-video w-full overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(10,10,15,0.7), rgba(10,10,15,0.85)), url(${img.collab})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <button
            onClick={() => setPlaying((v) => !v)}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-white shadow-glow-lg transition-transform hover:scale-110"
            aria-label={playing ? 'Pause' : 'Play'}
          >
            {playing ? (
              <span className="flex gap-1.5">
                <span className="h-6 w-1.5 rounded bg-white" />
                <span className="h-6 w-1.5 rounded bg-white" />
              </span>
            ) : (
              <Play size={32} />
            )}
          </button>
          <p className="mt-5 font-heading text-lg text-text">Product Demo</p>
          <p className="font-mono text-xs text-muted">Vertex in 3:24</p>
        </div>

        {/* Fake progress bar */}
        <div className="absolute inset-x-0 bottom-0 p-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-text">
              {Math.floor((progress / 100) * 204 / 60)}:
              {String(Math.floor(((progress / 100) * 204) % 60)).padStart(2, '0')}
            </span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #7C3AED, #ec4899)',
                }}
              />
            </div>
            <span className="font-mono text-xs text-muted">3:24</span>
          </div>
        </div>
      </div>
    </ModalShell>
  )
}
