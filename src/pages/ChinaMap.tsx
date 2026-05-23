import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import MapChart from '../components/MapChart'
import { provinceMeta, findProvinceByGeoCodeName } from '../data'

export default function ChinaMap() {
  const navigate = useNavigate()
  const [geoJson, setGeoJson] = useState<any>(null)

  useEffect(() => {
    fetch('https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json')
      .then((r) => r.json())
      .then(setGeoJson)
      .catch((err) => {
        console.error('加载中国地图数据失败:', err)
      })
  }, [])

  const handleProvinceClick = (name: string) => {
    const provinceId = findProvinceByGeoCodeName(name)
    if (provinceId) {
      navigate(`/province/${provinceId}`)
    }
  }

  return (
    <div className="page-body">
      <div className="map-container">
        {geoJson ? (
          <MapChart
            geoJson={geoJson}
            onRegionClick={handleProvinceClick}
          />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748b' }}>
            加载地图数据中...
          </div>
        )}
      </div>
      <div className="sidebar">
        <div className="info-card">
          <h3>使用说明</h3>
          <p style={{ fontSize: '14px', color: '#64748b', lineHeight: '1.8' }}>
            点击地图上的省份，进入该省份的详细介绍。
            <br /><br />
            全国 34 个省级行政区均可浏览。
          </p>
        </div>
        <div className="info-card" style={{ flex: 1, overflow: 'auto' }}>
          <h3>全部省份（{Object.keys(provinceMeta).length}个）</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {Object.entries(provinceMeta).map(([id, meta]) => (
              <div
                key={id}
                onClick={() => navigate(`/province/${id}`)}
                style={{
                  padding: '8px 12px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  background: '#f8fafc',
                  transition: 'background 0.15s',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#e8f0fe' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = '#f8fafc' }}
              >
                <span style={{ fontWeight: 500 }}>{meta.name}</span>
                <span style={{ fontSize: '11px', color: '#94a3b8' }}>{meta.capital}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}