import { useEffect, useRef, useState } from 'react'
import { useAppSelector } from '../../app/hooks'
import { searchCities } from '../../services/weatherApi'
import { t } from '../../i18n/translations'
import type { City } from '../../shared/types/weather'
import './CityAutocomplete.css'

interface CityAutocompleteProps {
  value: City | null
  onSelect: (city: City) => void
  disabled?: boolean
}

export function CityAutocomplete({ value, onSelect, disabled }: CityAutocompleteProps) {
  const lang = useAppSelector((state) => state.ui.language)
  const [query, setQuery] = useState(value ? `${value.name}${value.country ? `, ${value.country}` : ''}` : '')
  const [results, setResults] = useState<City[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (value) {
      setQuery(`${value.name}${value.country ? `, ${value.country}` : ''}`)
    }
  }, [value])

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([])
      return
    }

    const timer = window.setTimeout(async () => {
      setIsSearching(true)
      try {
        const cities = await searchCities(query, lang)
        setResults(cities)
        setIsOpen(true)
      } catch {
        setResults([])
      } finally {
        setIsSearching(false)
      }
    }, 350)

    return () => window.clearTimeout(timer)
  }, [query, lang])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (city: City) => {
    onSelect(city)
    setQuery(`${city.name}${city.country ? `, ${city.country}` : ''}`)
    setIsOpen(false)
  }

  return (
    <div className="city-autocomplete" ref={wrapperRef}>
      <input
        className="city-autocomplete__input"
        type="text"
        value={query}
        placeholder={t(lang, 'cityPlaceholder')}
        disabled={disabled}
        onChange={(event) => {
          setQuery(event.target.value)
          setIsOpen(true)
        }}
        onFocus={() => setIsOpen(true)}
        autoComplete="off"
      />

      {isOpen && (isSearching || results.length > 0 || query.trim().length >= 2) ? (
        <div className="city-autocomplete__dropdown">
          {isSearching ? (
            <div className="city-autocomplete__status">{t(lang, 'searching')}</div>
          ) : results.length > 0 ? (
            <ul className="city-autocomplete__list">
              {results.map((city) => (
                <li key={`${city.lat}-${city.lon}-${city.name}`}>
                  <button
                    type="button"
                    className="city-autocomplete__option"
                    onClick={() => handleSelect(city)}
                  >
                    {city.name}
                    {city.state ? `, ${city.state}` : ''}
                    {city.country ? ` (${city.country})` : ''}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="city-autocomplete__status">{t(lang, 'noResults')}</div>
          )}
        </div>
      ) : null}
    </div>
  )
}
