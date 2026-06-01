import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function AnalyticsDashboard() {
  const [funnel, setFunnel] = useState(null)
  const [dailyActive, setDailyActive] = useState([])
  const [topEvents, setTopEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadAnalytics()
  }, [])

  async function loadAnalytics() {
    setLoading(true)
    setError('')

    try {
      // Load funnel summary
      const { data: funnelData, error: funnelError } = await supabase
        .rpc('get_conversion_funnel')

      if (funnelError) throw funnelError
      setFunnel(funnelData || [])

      // Load daily active users (last 14 days)
      const { data: dailyData, error: dailyError } = await supabase
        .rpc('get_daily_active_users', { p_days: 14 })

      if (dailyError) throw dailyError
      setDailyActive(dailyData || [])

      // Load top events
      const { data: eventsData, error: eventsError } = await supabase
        .rpc('get_top_events', { p_limit: 15 })

      if (eventsError) throw eventsError
      setTopEvents(eventsData || [])
    } catch (err) {
      console.error('Analytics load error:', err)
      setError('Failed to load analytics data. Make sure the migration has been run.')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6 rounded-xl bg-yellow-50 border border-yellow-200">
        <p className="text-yellow-700 text-sm">{error}</p>
        <button onClick={loadAnalytics} className="mt-2 text-sm text-yellow-600 underline">
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-display font-bold text-gray-900">Growth Analytics</h2>
          <p className="text-sm text-gray-500">Conversion funnel and user engagement metrics</p>
        </div>
        <button
          onClick={loadAnalytics}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          Refresh
        </button>
      </div>

      {/* Conversion Funnel */}
      {funnel && funnel.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Conversion Funnel</h3>
          <div className="space-y-4">
            {funnel.map((stage, i) => (
              <div key={stage.stage}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{stage.stage}</span>
                  <span className="text-sm text-gray-500">
                    {stage.user_count} users ({stage.conversion_rate}%)
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${
                      i === 0 ? 'bg-primary-500' :
                      i === 1 ? 'bg-accent-500' :
                      i === 2 ? 'bg-blue-500' :
                      'bg-green-500'
                    }`}
                    style={{ width: `${Math.max(stage.conversion_rate, 2)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Daily Active Users */}
      {dailyActive.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Active Users (14 days)</h3>
          <div className="flex items-end gap-1 h-32">
            {dailyActive.slice().reverse().map((day) => {
              const maxUsers = Math.max(...dailyActive.map(d => d.active_users), 1)
              const height = (day.active_users / maxUsers) * 100
              return (
                <div
                  key={day.date}
                  className="flex-1 flex flex-col items-center"
                  title={`${day.date}: ${day.active_users} users, ${day.events_count} events`}
                >
                  <div
                    className="w-full bg-primary-400 hover:bg-primary-500 rounded-t transition-colors"
                    style={{ height: `${Math.max(height, 4)}%` }}
                  />
                  <span className="text-[8px] text-gray-400 mt-1 truncate w-full text-center">
                    {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Top Events */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Events</h3>
          <div className="space-y-2">
            {topEvents.map((event) => (
              <div key={event.event_name} className="flex items-center justify-between py-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary-400" />
                  <span className="text-sm text-gray-700">{event.event_name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 uppercase">{event.event_category}</span>
                  <span className="text-sm font-medium text-gray-900">{event.total_count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Funnel Summary */}
        {funnel && funnel.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Funnel Summary</h3>
            <div className="space-y-3">
              {funnel.map((stage, i) => {
                const dropOff = i > 0
                  ? Math.round((1 - stage.user_count / funnel[i - 1].user_count) * 100)
                  : 0
                return (
                  <div key={stage.stage} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{stage.stage}</span>
                    <div className="text-right">
                      <span className="text-sm font-medium text-gray-900">{stage.user_count}</span>
                      {i > 0 && (
                        <span className="text-xs text-red-500 ml-2">-{dropOff}%</span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}