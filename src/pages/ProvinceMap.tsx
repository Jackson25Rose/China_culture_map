import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import MapChart from '../components/MapChart'
import { provinceMeta, provinceThemes } from '../data'

export default function ProvinceMap() {
  const { provinceId } = useParams<{ provinceId: string }>()
  const navigate = useNavigate()
  const [geoJson, setGeoJson] = useState<any>(null)
  const [error, setError] = useState('')

  const meta = provinceId ? provinceMeta[provinceId] : null
  const theme = provinceId ? provinceThemes[provinceId] : null

  useEffect(() => {
    if (!provinceId || !meta) return
    setError('')
    setGeoJson(null)

    fetch(`https://geo.datav.aliyun.com/areas_v3/bound/${meta.geoCode}_full.json`)
      .then((r) => {
        if (!r.ok) throw new Error('Fetch failed')
        return r.json()
      })
      .then(setGeoJson)
      .catch(() => setError(`加载${meta.name}地图数据失败`))
  }, [provinceId])

  const handleCityClick = (name: string) => {
    const clean = name.replace(/市|自治州|地区|盟|区|县/g, '')

    if (meta?.cities) {
      for (const city of meta.cities) {
        if (city.id === clean || city.name === name || city.name.includes(clean) || clean.includes(city.id)) {
          navigate(`/city/${city.id}`)
          return
        }
      }
    }

    navigate(`/city/${clean}`)
  }

  if (!meta) {
    return (
      <div className="page-body">
        <div style={{ padding: '48px', textAlign: 'center', color: '#64748b' }}>未找到该省份信息</div>
      </div>
    )
  }

  const themeItems = theme?.items ? theme.items.split(' | ') : []

  return (
    <div className="page-body">
      <div className="map-container">
        {error ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8', fontSize: '14px' }}>
            {error}
          </div>
        ) : geoJson ? (
          <MapChart geoJson={geoJson} onRegionClick={handleCityClick} />
        ) : (
          <div className="loading-pulse" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748b' }}>
            加载地图数据中...
          </div>
        )}
      </div>
      <div className="sidebar">
        <div className="info-card">
          <h3>{meta.name}</h3>
          <div className="stat-grid">
            <div className="stat-item">
              <span className="stat-label">简称</span>
              <span className="stat-value">{meta.abbr}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">省会</span>
              <span className="stat-value">{meta.capital}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">面积</span>
              <span className="stat-value">{meta.area}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">人口</span>
              <span className="stat-value">{meta.population}</span>
            </div>
          </div>
        </div>

        {themeItems.length > 0 && (
          <div className="theme-items-card">
            <h4>{meta.name}代表元素</h4>
            <div className="theme-items">
              {themeItems.map((item, i) => (
                <span key={i} className="theme-item-tag">{item.trim()}</span>
              ))}
            </div>
          </div>
        )}

        <div className="info-card" style={{ flex: 1, overflow: 'auto' }}>
          <h3>行政区划（{meta.cities.length}个）</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {meta.cities.map((city) => (
              <div
                key={city.id}
                className="city-list-item"
                onClick={() => navigate(`/city/${city.id}`)}
              >
                {city.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}