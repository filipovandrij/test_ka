import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { useAppSelector } from '../../app/hooks'
import { t } from '../../i18n/translations'
import type { DailyPoint, HourlyPoint, ViewMode } from '../../shared/types/weather'
import './TemperatureChart.css'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler)

interface TemperatureChartProps {
  viewMode: ViewMode
  hourly: HourlyPoint[]
  daily: DailyPoint[]
}

function getCssVar(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

export function TemperatureChart({ viewMode, hourly, daily }: TemperatureChartProps) {
  const lang = useAppSelector((state) => state.ui.language)
  const theme = useAppSelector((state) => state.ui.theme)

  const points = viewMode === 'day' ? hourly : daily
  const labels = points.map((point) => point.label)
  const temps = points.map((point) => point.temp)

  const chartData = {
    labels,
    datasets: [
      {
        label: viewMode === 'day' ? t(lang, 'chartHourly') : t(lang, 'chartDaily'),
        data: temps,
        borderColor: getCssVar('--color-chart-line') || '#2563eb',
        backgroundColor: getCssVar('--color-chart-fill') || 'rgba(37, 99, 235, 0.15)',
        fill: true,
        tension: 0.35,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: { parsed: { y: number | null } }) =>
            `${context.parsed.y ?? 0}°C`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: getCssVar('--color-chart-grid') || 'rgba(100,116,139,0.2)',
        },
        ticks: {
          color: getCssVar('--color-text-muted') || '#64748b',
          maxRotation: 0,
          autoSkip: true,
          maxTicksLimit: viewMode === 'day' ? 8 : 5,
        },
      },
      y: {
        grid: {
          color: getCssVar('--color-chart-grid') || 'rgba(100,116,139,0.2)',
        },
        ticks: {
          color: getCssVar('--color-text-muted') || '#64748b',
          callback: (value: string | number) => `${value}°`,
        },
      },
    },
  }

  if (points.length === 0) {
    return (
      <div className="temperature-chart temperature-chart--empty">
        <p className="text-muted">{t(lang, 'selectCity')}</p>
      </div>
    )
  }

  return (
    <div className="temperature-chart" key={`${viewMode}-${theme}`}>
      <h3 className="temperature-chart__title">
        {viewMode === 'day' ? t(lang, 'chartHourly') : t(lang, 'chartDaily')}
      </h3>
      <div className="temperature-chart__canvas">
        <Line data={chartData} options={options} />
      </div>
    </div>
  )
}
