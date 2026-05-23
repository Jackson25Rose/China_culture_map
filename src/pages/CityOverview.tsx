import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import MapChart from '../components/MapChart'
import { getCity, moduleMeta } from '../data'

export default function CityOverview() {
  const { cityId } = useParams<{ cityId: string }>()
  const [geoJson, setGeoJson] = useState<any>(null)

  const city = cityId ? getCity(cityId) : null

  useEffect(() => {
    if (!cityId || !city) return
    // Try local first, then DataV API, then local import
    fetch(`/geojson/${city.geoCode}_full.json`)
      .then((r) => {
        if (!r.ok) throw new Error('Not found')
        return r.json()
      })
      .then(setGeoJson)
      .catch(() => {
        fetch(`https://geo.datav.aliyun.com/areas_v3/bound/${city.geoCode}_full.json`)
          .then((r) => {
            if (!r.ok) throw new Error('Fetch failed')
            return r.json()
          })
          .then(setGeoJson)
          .catch(() => {
            import(`../data/cities-geo/${cityId}.json`)
              .then((m) => setGeoJson(m.default))
              .catch(() => setGeoJson(null))
          })
      })
  }, [cityId])

  if (!city) {
    return (
      <div className="page-body">
        <div style={{ padding: '48px', textAlign: 'center', color: '#64748b' }}>未找到该城市信息</div>
      </div>
    )
  }

  return (
    <div>
      <div className="city-banner">
        <div>
          <div className="city-meta">{city.provinceName} · {city.type}</div>
          <h1>{city.name}</h1>
        </div>
      </div>
      <div className="city-overview-layout">
        <div className="city-overview-main">
          {/* City Map */}
          <div className="map-container" style={{ height: '360px' }}>
            {geoJson ? (
              <MapChart geoJson={geoJson} />
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8', fontSize: '13px' }}>
                暂无该城市区划地图数据
              </div>
            )}
          </div>

          {/* Module Cards */}
          <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <div style={{ padding: '20px 24px 0' }}>
              <h3 style={{ fontSize: '16px' }}>内容模块</h3>
            </div>
            <div className="module-grid">
              {Object.entries(moduleMeta).map(([key, mod]) => (
                <Link key={key} to={`/city/${cityId}/${key}`} className="module-card">
                  <div className="module-icon">{mod.icon}</div>
                  <div className="module-name">{mod.name}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="city-overview-side">
          <div className="info-card">
            <h3>城市概要</h3>
            <div className="stat-grid">
              <div className="stat-item">
                <span className="stat-label">所属省份</span>
                <span className="stat-value">{city.provinceName}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">行政类别</span>
                <span className="stat-value">{city.type}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">面积</span>
                <span className="stat-value">{city.area}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">人口</span>
                <span className="stat-value">{city.population}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">GDP</span>
                <span className="stat-value">{city.gdp}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">行政区划</span>
                <span className="stat-value">{city.districts}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
