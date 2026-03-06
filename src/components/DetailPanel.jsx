import { X, MapPin, Hotel, Cloud, DollarSign } from 'lucide-react';

export default function DetailPanel({ dest, onClose, inline = false }) {
    if (!dest) return null;

    const fmt = (dateStr) =>
        new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
        });

    return (
        <div className={`detail-panel ${inline ? 'detail-panel-inline' : ''}`}>
            {/* Hero image */}
            <div className="panel-image-wrap">
                <img
                    src={dest.image}
                    alt={dest.city}
                    className="panel-image"
                    onError={(e) => {
                        e.target.style.display = 'none';
                    }}
                />
                <div className="panel-image-overlay" />
                <div
                    className="panel-image-badge"
                    style={{ borderColor: `${dest.color}60`, color: dest.color }}
                >
                    Stop #{dest.id}
                </div>
                <button className="panel-close" onClick={onClose}>
                    ×
                </button>
                <div className="panel-image-title">
                    <div className="panel-emoji">{dest.emoji}</div>
                    <div className="panel-city">{dest.city}</div>
                </div>
            </div>

            {/* Body */}
            <div className="panel-body">
                {/* Meta chips */}
                <div className="panel-meta">
                    <div className="meta-chip">
                        <div className="meta-chip-label">Dates</div>
                        <div className="meta-chip-value">
                            {fmt(dest.dates.arrival)} → {fmt(dest.dates.departure)}
                        </div>
                    </div>
                    <div className="meta-chip">
                        <div className="meta-chip-label">Duration</div>
                        <div className="meta-chip-value">
                            {dest.nights} Night{dest.nights > 1 ? 's' : ''}
                        </div>
                    </div>
                    <div className="meta-chip">
                        <div className="meta-chip-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Hotel size={9} /> Hotel
                        </div>
                        <div className="meta-chip-value" style={{ fontSize: 11 }}>
                            {dest.hotel}
                        </div>
                    </div>
                    <div className="meta-chip">
                        <div className="meta-chip-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Cloud size={9} /> Weather
                        </div>
                        <div className="meta-chip-value" style={{ fontSize: 11 }}>
                            {dest.weather}
                        </div>
                    </div>
                </div>

                {/* Budget */}
                <div
                    className="meta-chip"
                    style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}
                >
                    <DollarSign size={12} color="var(--text-muted)" />
                    <div>
                        <div className="meta-chip-label">Estimated Budget</div>
                        <div className="meta-chip-value" style={{ color: dest.color }}>
                            {dest.budget}
                        </div>
                    </div>
                </div>

                {/* Description */}
                <p className="panel-desc">{dest.description}</p>

                {/* Highlights */}
                <div className="panel-section-title">
                    <MapPin size={9} style={{ display: 'inline', marginRight: 4 }} />
                    Points of Interest
                </div>
                <div className="panel-highlights">
                    {dest.highlights.map((h, i) => (
                        <div key={i} className="highlight-item">
                            <span className="highlight-name">{h.name}</span>
                            <span className="highlight-type">{h.type}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
