import { useState, useMemo } from 'react';
import { List, Table, CalendarDays } from 'lucide-react';
import { DESTINATIONS } from '../data/itinerary';

function formatDate(dateStr) {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}

function formatShortDate(dateStr) {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
    });
}

export default function CalendarView({ activeId, onSelect }) {
    const [viewMode, setViewMode] = useState('list');

    return (
        <div className="calendar-view">
            <div className="calendar-hero">
                <h2>✈️ Japan Journey · March 2026</h2>
                <p>14 days · 8 destinations · One unforgettable adventure</p>

                {/* View Mode Toggle */}
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: 28 }}>
                    <div style={{ display: 'flex', background: 'var(--bg-glass-light)', padding: 4, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                        <button
                            onClick={() => setViewMode('list')}
                            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 18px', borderRadius: 8, border: 'none', background: viewMode === 'list' ? 'var(--accent)' : 'transparent', color: viewMode === 'list' ? 'white' : 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'Inter', fontSize: 13, fontWeight: 500, transition: 'var(--transition)' }}
                        >
                            <List size={14} /> Timeline
                        </button>
                        <button
                            onClick={() => setViewMode('table')}
                            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 18px', borderRadius: 8, border: 'none', background: viewMode === 'table' ? 'var(--accent)' : 'transparent', color: viewMode === 'table' ? 'white' : 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'Inter', fontSize: 13, fontWeight: 500, transition: 'var(--transition)' }}
                        >
                            <Table size={14} /> Table View
                        </button>
                        <button
                            onClick={() => setViewMode('gantt')}
                            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 18px', borderRadius: 8, border: 'none', background: viewMode === 'gantt' ? 'var(--accent)' : 'transparent', color: viewMode === 'gantt' ? 'white' : 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'Inter', fontSize: 13, fontWeight: 500, transition: 'var(--transition)' }}
                        >
                            <CalendarDays size={14} /> Trip Calendar
                        </button>
                    </div>
                </div>
            </div>

            {viewMode === 'list' && (
                <div className="timeline">
                    {DESTINATIONS.map((dest) => {
                        const isActive = dest.id === activeId;
                        return (
                            <div
                                key={dest.id}
                                className="timeline-item"
                                style={{ '--item-color': dest.color }}
                            >
                                {/* Date Column */}
                                <div className="timeline-date-block">
                                    <div className="timeline-date-range" style={{ color: dest.color }}>
                                        {formatDate(dest.dates.arrival)}
                                    </div>
                                    <div className="timeline-date-nights">
                                        {dest.nights} night{dest.nights > 1 ? 's' : ''} · until{' '}
                                        {formatShortDate(dest.dates.departure)}
                                    </div>
                                </div>

                                {/* Card */}
                                <div
                                    className={`timeline-card${isActive ? ' active' : ''}`}
                                    onClick={() => onSelect(isActive ? null : dest.id)}
                                    style={isActive ? { borderColor: dest.color, boxShadow: `0 0 0 1px ${dest.color}40` } : {}}
                                >
                                    <div className="timeline-card-header">
                                        <span className="timeline-emoji">{dest.emoji}</span>
                                        <div>
                                            <div className="timeline-city">{dest.city}</div>
                                            <div className="timeline-country">{dest.country}</div>
                                        </div>
                                        <div style={{ marginLeft: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                                            <span
                                                style={{
                                                    fontSize: 10,
                                                    fontWeight: 700,
                                                    padding: '3px 10px',
                                                    borderRadius: 99,
                                                    background: `${dest.color}22`,
                                                    border: `1px solid ${dest.color}44`,
                                                    color: dest.color,
                                                }}
                                            >
                                                Stop #{dest.id}
                                            </span>
                                            <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{dest.weather}</span>
                                        </div>
                                    </div>

                                    <p className="timeline-desc">{dest.description}</p>

                                    <div className="timeline-chips">
                                        {dest.highlights.map((h, i) => (
                                            <span key={i} className="timeline-chip">
                                                {h.name}
                                            </span>
                                        ))}
                                    </div>

                                    {isActive && (
                                        <div
                                            style={{
                                                marginTop: 12,
                                                paddingTop: 12,
                                                borderTop: '1px solid var(--border)',
                                                display: 'flex',
                                                gap: 12,
                                                fontSize: 11,
                                                color: 'var(--text-secondary)',
                                            }}
                                        >
                                            <span>🏨 {dest.hotel}</span>
                                            <span>💰 {dest.budget}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {viewMode === 'table' && (
                <div style={{ maxWidth: 1000, margin: '0 auto', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 600 }}>
                            <thead style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid var(--border)' }}>
                                <tr>
                                    <th style={{ padding: '16px 20px', color: 'var(--text-muted)', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>#</th>
                                    <th style={{ padding: '16px 20px', color: 'var(--text-muted)', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>City</th>
                                    <th style={{ padding: '16px 20px', color: 'var(--text-muted)', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>Dates</th>
                                    <th style={{ padding: '16px 20px', color: 'var(--text-muted)', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>Duration</th>
                                    <th style={{ padding: '16px 20px', color: 'var(--text-muted)', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>Hotel</th>
                                    <th style={{ padding: '16px 20px', color: 'var(--text-muted)', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>Avg Weather</th>
                                </tr>
                            </thead>
                            <tbody>
                                {DESTINATIONS.map((dest) => {
                                    const isActive = dest.id === activeId;
                                    return (
                                        <tr
                                            key={dest.id}
                                            onClick={() => onSelect(isActive ? null : dest.id)}
                                            style={{
                                                borderBottom: '1px solid var(--border)',
                                                cursor: 'pointer',
                                                background: isActive ? 'rgba(255,255,255,0.04)' : 'transparent',
                                                transition: 'var(--transition)'
                                            }}
                                            onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.02)' }}
                                            onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
                                        >
                                            <td style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontSize: 12 }}>{dest.id}</td>
                                            <td style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
                                                <div style={{ width: 32, height: 32, borderRadius: 8, background: `${dest.color}22`, border: `1px solid ${dest.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                                                    {dest.emoji}
                                                </div>
                                                <div>
                                                    <div style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: 14 }}>{dest.city}</div>
                                                    <div style={{ color: 'var(--text-secondary)', fontSize: 11 }}>{dest.country}</div>
                                                </div>
                                            </td>
                                            <td style={{ padding: '16px 20px', color: 'var(--text-primary)', fontSize: 13, whiteSpace: 'nowrap' }}>
                                                {formatShortDate(dest.dates.arrival)} <span style={{ color: 'var(--text-muted)' }}>→</span> {formatShortDate(dest.dates.departure)}
                                            </td>
                                            <td style={{ padding: '16px 20px', color: 'var(--text-secondary)' }}>
                                                <span style={{ background: 'var(--bg-glass-light)', padding: '4px 10px', borderRadius: 99, border: '1px solid var(--border)', fontSize: 11, whiteSpace: 'nowrap' }}>
                                                    {dest.nights} Night{dest.nights > 1 ? 's' : ''}
                                                </span>
                                            </td>
                                            <td style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontSize: 13 }}>{dest.hotel}</td>
                                            <td style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontSize: 13 }}>{dest.weather}</td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {viewMode === 'gantt' && (
                <div style={{ maxWidth: 1000, margin: '0 auto', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border)', padding: '32px' }}>

                    {/* Calendar Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 18, fontWeight: 600 }}>
                            <CalendarDays size={20} color="var(--accent)" />
                            <span>Trip Calendar</span>
                        </div>
                        <div style={{ fontSize: 16, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 16 }}>
                            <span style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>{"<"}</span>
                            <span>March 2026</span>
                            <span style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>{">"}</span>
                        </div>
                    </div>

                    {/* Days of Week Header */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, marginBottom: 16 }}>
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                            <div key={day} style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 13, fontWeight: 600 }}>
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Calendar Grid Content */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {(() => {
                            // Target month: March 2026. 
                            // Mar 1, 2026 is Sunday. We'll start grid from Mon Feb 23

                            const daysInGrid = [];
                            for (let i = 23; i <= 28; i++) daysInGrid.push({ num: i, type: 'prev', current: false, date: new Date(2026, 1, i) });
                            for (let i = 1; i <= 31; i++) daysInGrid.push({ num: i, type: 'curr', current: true, date: new Date(2026, 2, i) });
                            for (let i = 1; i <= 5; i++) daysInGrid.push({ num: i, type: 'next', current: false, date: new Date(2026, 3, i) });

                            const rows = [];
                            for (let i = 0; i < 6; i++) {
                                rows.push(daysInGrid.slice(i * 7, (i + 1) * 7));
                            }

                            return rows.map((week, rIdx) => (
                                <div key={rIdx} style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px 8px', minHeight: 64, position: 'relative', marginTop: 8 }}>

                                    {/* Date Numbers row */}
                                    {week.map((d, cIdx) => (
                                        <div key={cIdx} style={{ textAlign: 'center', color: d.current ? 'var(--text-primary)' : 'var(--text-muted)', fontSize: 14, fontWeight: 600, opacity: d.current ? 1 : 0.4, paddingBottom: 8 }}>
                                            {d.num}
                                        </div>
                                    ))}

                                    {/* Absolute positioned spans for events in this week */}
                                    <div style={{ position: 'absolute', top: 28, left: 0, right: 0, height: 32 }}>
                                        {DESTINATIONS.map((dest) => {
                                            const arrival = new Date(dest.dates.arrival + 'T00:00:00');
                                            const depart = new Date(dest.dates.departure + 'T00:00:00');
                                            const isActive = activeId === dest.id;

                                            // Check if this destination falls into the current week
                                            const weekStart = week[0].date;
                                            weekStart.setHours(0, 0, 0, 0);
                                            const weekEnd = week[6].date;
                                            weekEnd.setHours(23, 59, 59, 999);

                                            if (depart < weekStart || arrival > weekEnd) return null; // Doesn't overlap week

                                            let startCol = 1;
                                            if (arrival > weekStart) {
                                                const dayIdx = week.findIndex(d => d.date.getDate() === arrival.getDate() && d.date.getMonth() === arrival.getMonth());
                                                startCol = dayIdx + 1;
                                            }

                                            let endCol = 8;
                                            if (depart <= weekEnd) {
                                                const dayIdx = week.findIndex(d => d.date.getDate() === depart.getDate() && d.date.getMonth() === depart.getMonth());
                                                if (dayIdx !== -1) {
                                                    endCol = dayIdx + 1;
                                                }
                                            }

                                            // Calculate the span (number of days)
                                            // +1 because if startCol=1 and endCol=1, span=1. BUT if it spans across the whole day, start is 1, end is 2... wait.
                                            // The depart day is technically the morning of the next destination.
                                            // For visuals, let's span until the column before endCol if start != end.
                                            const span = endCol - startCol;
                                            // If span is 0 that means it arrives and leaves on the same day? Our itinerary doesn't have 0-day stays.

                                            if (span <= 0) return null;

                                            return (
                                                <div
                                                    key={dest.id + '-' + rIdx}
                                                    onClick={() => onSelect(isActive ? null : dest.id)}
                                                    style={{
                                                        position: 'absolute',
                                                        left: `calc(${(startCol - 1) * (100 / 7)}% + 4px)`,
                                                        width: `calc(${span * (100 / 7)}% - 8px)`,
                                                        height: '100%',
                                                        background: dest.color,
                                                        borderRadius: 6,
                                                        color: '#fff',
                                                        fontSize: 11,
                                                        fontWeight: 600,
                                                        padding: '6px 8px',
                                                        whiteSpace: 'nowrap',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                        cursor: 'pointer',
                                                        boxShadow: isActive ? '0 0 0 2px var(--bg-card), 0 0 0 4px ' + dest.color : 'none',
                                                        transition: 'transform 0.1s ease, box-shadow 0.2s',
                                                        transform: isActive ? 'scale(1.02)' : 'none',
                                                        zIndex: isActive ? 10 : 1
                                                    }}
                                                >
                                                    {dest.city}, {dest.country}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ));
                        })()}
                    </div>

                    {/* Legendary Footer */}
                    <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: '12px 24px' }}>
                        {DESTINATIONS.map(d => (
                            <div
                                key={d.id}
                                style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer' }}
                                onClick={() => onSelect(d.id)}
                            >
                                <div style={{ width: 12, height: 12, borderRadius: '50%', background: d.color }} />
                                <span style={{ fontWeight: activeId === d.id ? 700 : 400, color: activeId === d.id ? 'var(--text-primary)' : 'inherit' }}>
                                    {d.city}, {d.country} <span style={{ opacity: 0.5, marginLeft: 4 }}>{formatShortDate(d.dates.arrival)} - {formatShortDate(d.dates.departure)}</span>
                                </span>
                            </div>
                        ))}
                    </div>

                </div>
            )}

            {/* Footer spacer */}
            <div style={{ height: 48 }} />
        </div>
    );
}
