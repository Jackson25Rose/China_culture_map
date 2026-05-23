import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ChinaMap from './pages/ChinaMap'
import ProvinceMap from './pages/ProvinceMap'
import CityOverview from './pages/CityOverview'
import ModuleDetail from './pages/ModuleDetail'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<ChinaMap />} />
        <Route path="/province/:provinceId" element={<ProvinceMap />} />
        <Route path="/city/:cityId" element={<CityOverview />} />
        <Route path="/city/:cityId/:moduleId" element={<ModuleDetail />} />
      </Route>
    </Routes>
  )
}
