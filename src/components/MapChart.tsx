import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'

interface MapChartProps {
  geoJson: any
  onRegionClick?: (name: string) => void
  style?: React.CSSProperties
}

export default function MapChart({ geoJson, onRegionClick, style }: MapChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<echarts.ECharts | null>(null)

  useEffect(() => {
    if (!containerRef.current || !geoJson) return

    const mapName = 'map_' + Date.now()
    echarts.registerMap(mapName, geoJson)

    const chart = echarts.init(containerRef.current)
    chartRef.current = chart

    chart.setOption({
      tooltip: {
        trigger: 'item',
        formatter: '{b}',
      },
      series: [
        {
          type: 'map',
          map: mapName,
          roam: true,
          label: {
            show: true,
            fontSize: 10,
            color: '#333',
          },
          itemStyle: {
            areaColor: '#e8f4f8',
            borderColor: '#fff',
            borderWidth: 1.5,
          },
          emphasis: {
            label: {
              show: true,
              fontWeight: 'bold',
            },
            itemStyle: {
              areaColor: '#1a56db',
            },
          },
          select: {
            itemStyle: {
              areaColor: '#fbbf24',
            },
          },
        },
      ],
    })

    if (onRegionClick) {
      chart.on('click', (params: any) => {
        if (params.name) {
          onRegionClick(params.name)
        }
      })
    }

    const handleResize = () => chart.resize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      chart.dispose()
    }
  }, [geoJson, onRegionClick])

  // resize when container changes
  useEffect(() => {
    chartRef.current?.resize()
  })

  return <div ref={containerRef} style={{ width: '100%', height: '100%', ...style }} />
}
