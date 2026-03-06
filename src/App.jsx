import { useState, lazy, Suspense } from 'react';
import { Map, Calendar, Globe } from 'lucide-react';
import Sidebar from './components/Sidebar';
import DetailPanel from './components/DetailPanel';
import CalendarView from './components/CalendarView';
import { DESTINATIONS, TRIP } from './data/itinerary';
import './index.css';

// Lazy load the heavy map component
const MapView = lazy(() => import('./components/MapView'));

const TABS = [
  { id: 'map', label: 'Map', Icon: Map },
  { id: 'calendar', label: 'Calendar', Icon: Calendar },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('map');
  const [activeId, setActiveId] = useState(null);

  const activeDest = DESTINATIONS.find((d) => d.id === activeId) || null;

  const handleSelect = (id) => {
    setActiveId(id);
    if (id && activeTab !== 'map') {
      // Optionally keep calendar; just update active
    }
  };

  const handleMarkerClick = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="app">
      {/* ─── HEADER ─── */}
      <header className="header">
        {/* Brand */}
        <div className="header-brand">
          <div className="header-logo">✈️</div>
          <div>
            <div className="header-title">{TRIP.title}</div>
            <div className="header-subtitle">{TRIP.subtitle}</div>
          </div>
        </div>

        {/* Stats */}
        <div className="header-stats">
          <div className="header-stat">
            <div className="header-stat-value">{TRIP.duration}</div>
            <div className="header-stat-label">Duration</div>
          </div>
          <div style={{ width: 1, height: 28, background: 'var(--border)' }} />
          <div className="header-stat">
            <div className="header-stat-value">{TRIP.totalStops}</div>
            <div className="header-stat-label">Stops</div>
          </div>
          <div style={{ width: 1, height: 28, background: 'var(--border)' }} />
          <div className="header-stat">
            <div className="header-stat-value">🌸</div>
            <div className="header-stat-label">Season</div>
          </div>
        </div>

        {/* Tabs */}
        <nav className="header-tabs">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              className={`tab-btn${activeTab === id ? ' active' : ''}`}
              onClick={() => setActiveTab(id)}
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </nav>
      </header>

      {/* ─── SIDEBAR ─── */}
      <Sidebar activeId={activeId} onSelect={handleSelect} />

      {/* ─── MAIN ─── */}
      <main className="main">
        {activeTab === 'map' && (
          <>
            <Suspense
              fallback={
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-muted)',
                    fontSize: 14,
                    gap: 10,
                  }}
                >
                  <Globe size={18} />
                  Loading map...
                </div>
              }
            >
              <MapView activeId={activeId} onSelect={handleMarkerClick} />
            </Suspense>

            {/* Map legend */}
            <div className="map-legend">
              <div className="legend-label">Route</div>
              {DESTINATIONS.map((d) => (
                <div
                  key={d.id}
                  className="legend-item"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleMarkerClick(d.id)}
                >
                  <div className="legend-dot" style={{ background: d.color }} />
                  <span className="legend-text">{d.city}</span>
                </div>
              ))}
            </div>

            {/* Detail Panel */}
            {activeDest && (
              <DetailPanel
                dest={activeDest}
                onClose={() => setActiveId(null)}
              />
            )}
          </>
        )}

        {activeTab === 'calendar' && (
          <div style={{ display: 'flex', width: '100%', height: '100%' }}>
            <div style={{ flex: 1, minWidth: 0, height: '100%' }}>
              <CalendarView activeId={activeId} onSelect={handleSelect} />
            </div>
            {activeDest && (
              <div style={{ width: 360, flexShrink: 0, borderLeft: '1px solid var(--border)', background: 'var(--bg-surface)', height: '100%', position: 'relative' }}>
                <DetailPanel
                  dest={activeDest}
                  onClose={() => setActiveId(null)}
                  inline
                />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
