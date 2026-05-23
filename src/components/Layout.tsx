import { Outlet, Link, useLocation } from 'react-router-dom'
import { provinceMeta, getCity, provinceThemes } from '../data'

const defaultTheme = {
  gradient: 'linear-gradient(135deg, #1e3a5f 0%, #1a56db 100%)',
  colors: ['#1e3a5f', '#1a56db', '#3b82f6'],
}

export default function Layout() {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean).map(decodeURIComponent)

  // Build breadcrumbs
  const breadcrumbs: { label: string; to?: string }[] = [
    { label: '中国', to: '/' },
  ]

  if (segments[0] === 'province' && segments[1]) {
    const meta = provinceMeta[segments[1]]
    breadcrumbs.push({ label: meta?.name || segments[1], to: `/province/${segments[1]}` })
  }

  if (segments[0] === 'city' && segments[1]) {
    const city = getCity(segments[1])
    const provinceId = city?.provinceId
    const provinceName = provinceId ? provinceMeta[provinceId]?.name : ''
    if (provinceId && provinceName) {
      breadcrumbs.push({ label: provinceName, to: `/province/${provinceId}` })
    }
    breadcrumbs.push({ label: city?.name || segments[1], to: `/city/${segments[1]}` })
  }

  if (segments[0] === 'city' && segments[2]) {
    const moduleNames: Record<string, string> = {
      geography: '地理概览',
      history: '历史沿革',
      celebrities: '文化名人',
      attractions: '名胜古迹',
      specialties: '特色风物',
      economy: '人口经济',
    }
    breadcrumbs.push({ label: moduleNames[segments[2]] || segments[2] })
  }

  // Determine province theme from URL
  let provinceId: string | null = null
  if (segments[0] === 'province' && segments[1]) {
    provinceId = segments[1]
  } else if (segments[0] === 'city' && segments[1]) {
    const city = getCity(segments[1])
    provinceId = city?.provinceId || null
  }

  const theme = provinceId ? provinceThemes[provinceId] : null
  const gradient = theme?.gradient || defaultTheme.gradient
  const colors = theme?.colors || defaultTheme.colors

  return (
    <div className="page">
      {/* Province background layer */}
      <div className="province-bg">
        <div
          className="province-bg-gradient"
          style={{ background: gradient }}
        />
        <div className="province-bg-orb province-bg-orb--1"
          style={{ background: `radial-gradient(ellipse 60vw 40vw at center, ${colors[0]} 0%, transparent 70%)` }}
        />
        <div className="province-bg-orb province-bg-orb--2"
          style={{ background: `radial-gradient(ellipse 50vw 35vw at center, ${colors[1]} 0%, transparent 70%)` }}
        />
        <div className="province-bg-orb province-bg-orb--3"
          style={{ background: `radial-gradient(ellipse 40vw 30vw at center, ${colors[2]} 0%, transparent 70%)` }}
        />
      </div>

      <div className="header">
        <div>
          <h1>中国人文地理</h1>
          <div className="subtitle">探索华夏大地的山川人文</div>
        </div>
      </div>
      <div className="breadcrumb">
        {breadcrumbs.map((item, i) => (
          <span key={i}>
            {i > 0 && <span className="sep"> &gt; </span>}
            {item.to ? <Link to={item.to}>{item.label}</Link> : <span className="current">{item.label}</span>}
          </span>
        ))}
      </div>
      <Outlet />
    </div>
  )
}