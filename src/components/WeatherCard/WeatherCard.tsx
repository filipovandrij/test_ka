import { useAppSelector } from '../../app/hooks'
import { t } from '../../i18n/translations'
import type { BlockWeatherData, DisplayMode } from '../../shared/types/weather'
import { getWeatherIconUrl } from '../../shared/utils/weatherHelpers'
import './WeatherCard.css'

interface WeatherCardProps {
  data: BlockWeatherData
  displayMode: DisplayMode
  isFavorite: boolean
}

export function WeatherCard({ data, displayMode, isFavorite }: WeatherCardProps) {
  const lang = useAppSelector((state) => state.ui.language)

  const periodStats = displayMode === 'day' ? data.dayStats : data.nightStats
  const icon = periodStats?.icon ?? data.current.icon
  const temp = periodStats?.temp ?? data.current.temp
  const description = periodStats?.description ?? data.current.description

  return (
    <article className={`weather-card ${isFavorite ? 'weather-card--favorite' : ''}`}>
      {isFavorite ? (
        <span className="weather-card__badge" title={t(lang, 'favoriteBadge')}>
          ★ {t(lang, 'favoriteBadge')}
        </span>
      ) : null}

      <div className="weather-card__main">
        <img
          className="weather-card__icon"
          src={getWeatherIconUrl(icon)}
          alt={description}
          width={80}
          height={80}
        />
        <div>
          <h3 className="weather-card__city">
            {data.current.cityName}
            {data.current.country ? `, ${data.current.country}` : ''}
          </h3>
          <p className="weather-card__temp">{temp}°C</p>
          <p className="weather-card__desc">{description}</p>
        </div>
      </div>

      <dl className="weather-card__stats">
        <div className="weather-card__stat">
          <dt>{t(lang, 'feelsLike')}</dt>
          <dd>{data.current.feelsLike}°C</dd>
        </div>
        <div className="weather-card__stat">
          <dt>{t(lang, 'humidity')}</dt>
          <dd>{data.current.humidity}%</dd>
        </div>
        <div className="weather-card__stat">
          <dt>{t(lang, 'pressure')}</dt>
          <dd>
            {data.current.pressure} {t(lang, 'hPa')}
          </dd>
        </div>
        <div className="weather-card__stat">
          <dt>{t(lang, 'wind')}</dt>
          <dd>
            {data.current.windSpeed} {t(lang, 'mps')}
          </dd>
        </div>
      </dl>
    </article>
  )
}
