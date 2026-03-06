import { DESTINATIONS } from '../data/itinerary';

function formatDateRange(arrival, departure) {
    const fmt = (d) =>
        new Date(d + 'T00:00:00').toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
        });
    return `${fmt(arrival)} – ${fmt(departure)}`;
}

export default function Sidebar({ activeId, onSelect }) {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <span className="sidebar-label">Itinerary</span>
                <span className="sidebar-count">{DESTINATIONS.length} cities</span>
            </div>

            <div className="dest-list">
                {DESTINATIONS.map((dest) => {
                    const isActive = dest.id === activeId;
                    return (
                        <div
                            key={dest.id}
                            className={`dest-card${isActive ? ' active' : ''}`}
                            style={{ '--card-color': dest.color }}
                            onClick={() => onSelect(isActive ? null : dest.id)}
                        >
                            <div className="dest-card-top">
                                <div className="dest-card-left">
                                    <span className="dest-num">#{dest.id}</span>
                                    <span className="dest-emoji">{dest.emoji}</span>
                                    <div className="dest-info">
                                        <div className="dest-city">{dest.city}</div>
                                        <div className="dest-dates">
                                            {formatDateRange(dest.dates.arrival, dest.dates.departure)}
                                        </div>
                                    </div>
                                </div>
                                <span className="dest-nights">
                                    {dest.nights}N
                                </span>
                            </div>
                            {isActive && (
                                <div className="dest-card-tags">
                                    {dest.highlights.slice(0, 3).map((h, i) => (
                                        <span key={i} className="dest-tag">
                                            {h.name}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </aside>
    );
}
