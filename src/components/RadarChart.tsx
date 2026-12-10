import type { DimensionScore } from '../data/types'

interface Props {
  dims: DimensionScore[]
}

const SIZE = 320
const CX = 160
const CY = 150
const R = 96

const angleOf = (i: number) => -Math.PI / 2 + (i * Math.PI * 2) / 6

const pointAt = (i: number, ratio: number): [number, number] => {
  const a = angleOf(i)
  return [CX + Math.cos(a) * R * ratio, CY + Math.sin(a) * R * ratio]
}

const ringPath = (ratio: number) =>
  Array.from({ length: 6 }, (_, i) => pointAt(i, ratio))
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ') + ' Z'

export default function RadarChart({ dims }: Props) {
  const values = dims.map((d) => Math.max(0, Math.min(100, d.value)))
  const polygon = values
    .map((value, i) => pointAt(i, value / 100))
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ')

  return (
    <svg
      className="radar-svg"
      viewBox={`0 0 ${SIZE} ${SIZE - 10}`}
      role="img"
      aria-label={`六维倾向雷达图：${dims.map((d) => `${d.label} ${d.value}`).join('，')}`}
    >
      <defs>
        <linearGradient id="radarFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7a68ff" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#a15cf6" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#ff8968" stopOpacity="0.32" />
        </linearGradient>
      </defs>

      {[0.25, 0.5, 0.75, 1].map((ratio) => (
        <path key={ratio} d={ringPath(ratio)} fill="none" stroke="rgba(27,26,35,0.1)" strokeWidth="1" />
      ))}

      {Array.from({ length: 6 }, (_, i) => {
        const [x, y] = pointAt(i, 1)
        return (
          <line
            key={`axis-${i}`}
            x1={CX}
            y1={CY}
            x2={x}
            y2={y}
            stroke="rgba(27,26,35,0.1)"
            strokeWidth="1"
          />
        )
      })}

      <polygon points={polygon} fill="url(#radarFill)" stroke="#6b5cf6" strokeWidth="2" strokeLinejoin="round" />

      {values.map((value, i) => {
        const [x, y] = pointAt(i, value / 100)
        return <circle key={`dot-${i}`} cx={x} cy={y} r="3.2" fill="#fff" stroke="#6b5cf6" strokeWidth="2" />
      })}

      {dims.map((dim, i) => {
        const [x, y] = pointAt(i, 1.24)
        const cos = Math.cos(angleOf(i))
        const anchor = cos > 0.35 ? 'start' : cos < -0.35 ? 'end' : 'middle'
        return (
          <text
            key={dim.key}
            x={x}
            y={y + 4}
            textAnchor={anchor}
            fontSize="12"
            fill="#6f6b83"
          >
            {dim.label}
          </text>
        )
      })}
    </svg>
  )
}
