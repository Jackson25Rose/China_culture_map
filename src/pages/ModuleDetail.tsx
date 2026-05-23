import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { getCity, moduleMeta } from '../data'

export default function ModuleDetail() {
  const { cityId, moduleId } = useParams<{ cityId: string; moduleId: string }>()
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)

  const city = cityId ? getCity(cityId) : null
  const mod = moduleId ? moduleMeta[moduleId] : null

  useEffect(() => {
    if (!cityId || !moduleId) return
    setLoading(true)
    setContent('')

    import(`../data/cities/${cityId}/${moduleId}.md?raw`)
      .then((m) => {
        setContent(m.default)
        setLoading(false)
      })
      .catch(() => {
        setContent('')
        setLoading(false)
      })
  }, [cityId, moduleId])

  if (!city || !mod) {
    return (
      <div style={{ padding: '48px', textAlign: 'center', color: '#64748b' }}>页面不存在</div>
    )
  }

  return (
    <div>
      <div className="content-page">
        <div className="module-nav">
          {Object.entries(moduleMeta).map(([key, m]) => (
            <Link
              key={key}
              to={`/city/${cityId}/${key}`}
              className={key === moduleId ? 'active' : ''}
            >
              {m.icon} {m.name}
            </Link>
          ))}
        </div>

        <h2>{mod.icon} {mod.name}</h2>

        {loading ? (
          <div style={{ padding: '48px', textAlign: 'center', color: '#94a3b8' }}>加载中...</div>
        ) : content ? (
          <div className="markdown-body">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        ) : (
          <div style={{ padding: '48px', textAlign: 'center', color: '#94a3b8' }}>暂无内容，敬请期待</div>
        )}
      </div>
    </div>
  )
}
