import type { DimScore } from '../data/types'

interface Props {
  dims: DimScore[]
}

const SIZE = 260
const CENTER = SIZE / 2
const RADIUS = 86

export default function DimensionChart({ dims }: Props) {
  const count = dims.length
  const angleAt = (i: number) => (Math.PI * 2 * i) / count - Math.PI / 2
  const point = (i: number, ratio: number) => {
    const angle = angleAt(i)
    return [CENTER + Math.cos(angle) * RADIUS * ratio, CENTER + Math.sin(angle) * RADIUS * ratio]
  }
  const polygon = (ratio: number) =>
    dims
      .map((_, i) => point(i, ratio).map((v) => v.toFixed(1)).join(','))
      .join(' ')

  const valuePoints = dims
    .map((item, i) => point(i, Math.max(0.06, item.percent / 100)).map((v) => v.toFixed(1)).join(','))
    .join(' ')

  return (
    <svg className="radar-svg" viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="当前测试维度雷达图">
      {[0.25, 0.5, 0.75, 1].map((ratio) => (
        <polygon
          key={ratio}
          points={polygon(ratio)}
          fill={ratio === 1 ? 'rgba(107,92,246,0.05)' : 'none'}
          stroke="rgba(27,26,35,0.12)"
          strokeWidth="1"
        />
      ))}
      {dims.map((item, i) => {
        const [x, y] = point(i, 1)
        return (
          <line
            key={item.dim.id}
            x1={CENTER}
            y1={CENTER}
            x2={x}
            y2={y}
            stroke="rgba(27,26,35,0.1)"
            strokeWidth="1"
          />
        )
      })}
      <polygon points={valuePoints} fill="rgba(107,92,246,0.22)" stroke="#6b5cf6" strokeWidth="2" />
      {dims.map((item, i) => {
        const [x, y] = point(i, Math.max(0.06, item.percent / 100))
        return <circle key={item.dim.id} cx={x} cy={y} r="3.4" fill="#5b46e0" />
      })}
      {dims.map((item, i) => {
        const [rawX, rawY] = point(i, 1.23)
        const x = Math.min(SIZE - 42, Math.max(42, rawX))
        const y = Math.min(SIZE - 8, Math.max(16, rawY + 4))
        return (
          <text
            key={item.dim.id}
            x={x}
            y={y}
            textAnchor="middle"
            fontSize="11"
            fill="#6f6b83"
            fontWeight={item.percent === 100 ? 700 : 500}
          >
            {item.dim.label}
          </text>
        )
      })}
    </svg>
  )
}
