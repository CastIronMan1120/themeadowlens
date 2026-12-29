import React, { useEffect, useState, useCallback } from 'react';
import { useClient } from 'sanity';

const GA4_DASHBOARD_URL =
  'https://analytics.google.com/analytics/web/#/a422190313p571965230/reports/intelligenthome';
const VERCEL_ANALYTICS_URL =
  'https://vercel.com/dmc112058-5136/themeadowlens-app/analytics';
const GSC_DASHBOARD_URL =
  'https://search.google.com/search-console?resource_id=https%3A%2F%2Fthemeadowlens.com%2F';

export function SystemMetrics() {
  const client = useClient({ apiVersion: '2024-03-01', useCdn: false });
  const [data, setData] = useState({
    loading: true,
    storageCount: 0,
    storageBytes: 0,
    publishedCount: 0,
    warehouseCount: 0,
    venueCount: 0,
    leadCount: 0,
  });

  const fetchMetrics = useCallback(async () => {
    setData((prev) => ({ ...prev, loading: true }));
    try {
      const result = await client.fetch(`{
        "storageCount": count(*[_type == "sanity.imageAsset"]),
        "storageBytes": math::sum(*[_type == "sanity.imageAsset"].size),
        "publishedCount": count(*[_type == "artwork" && !(_id in path("drafts.**")) && defined(category)]),
        "warehouseCount": count(*[_type == "artwork" && !defined(category) && spotlightOnly != true]),
        "venueCount": count(*[_type == "category" && !(_id in path("drafts.**"))]),
        "leadCount": count(*[_type == "lead"])
      }`);
      setData({
        loading: false,
        storageCount: result.storageCount || 0,
        storageBytes: result.storageBytes || 0,
        publishedCount: result.publishedCount || 0,
        warehouseCount: result.warehouseCount || 0,
        venueCount: result.venueCount || 0,
        leadCount: result.leadCount || 0,
      });
    } catch (err) {
      console.error('Error fetching SystemMetrics:', err);
      setData((prev) => ({ ...prev, loading: false }));
    }
  }, [client]);

  useEffect(() => {
    fetchMetrics();
  }, [fetchMetrics]);

  const gbUsed = ((data.storageBytes || 0) / (1024 * 1024 * 1024)).toFixed(2);
  const gbLimit = 100.0;
  const percentage = Math.min((parseFloat(gbUsed) / gbLimit) * 100, 100);

  return (
    <div
      style={{
        padding: '2rem',
        maxWidth: '1320px',
        margin: '0 auto',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        color: '#f8fafc',
        background: '#090d16',
        minHeight: '100vh',
      }}
    >
      {/* Top Header Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          paddingBottom: '1.5rem',
          marginBottom: '1.75rem',
          borderBottom: '1px solid #1e293b',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
            <span
              style={{
                display: 'inline-block',
                width: '10px',
                height: '10px',
                borderRadius: '999px',
                background: '#10b981',
                boxShadow: '0 0 8px #10b981',
              }}
            />
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#34d399',
              }}
            >
              Analytics Command Center + Sanity Cloud Telemetry
            </span>
          </div>
          <h2 style={{ fontSize: '1.75rem', margin: 0, fontWeight: 700, color: '#ffffff' }}>
            Traffic Analytics, Google Search &amp; Gallery Storage
          </h2>
          <p style={{ color: '#94a3b8', margin: '0.35rem 0 0 0', fontSize: '0.9rem' }}>
            Bot-filtered visitor traffic is tracked live by Google Analytics 4 (G-7GX263NM76), Vercel Web Analytics, and Google Search Console.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchMetrics}
          style={{
            padding: '0.6rem 1.1rem',
            borderRadius: '8px',
            border: '1px solid #334155',
            background: '#1e293b',
            color: '#f8fafc',
            fontSize: '0.82rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          ↻ Refresh Gallery Metrics
        </button>
      </div>

      {/* 1. OFFICIAL LIVE ANALYTICS DASHBOARDS (3-TOOL STACK) */}
      <div style={{ marginBottom: '2rem' }}>
        <div
          style={{
            fontSize: '0.8rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#94a3b8',
            marginBottom: '0.85rem',
          }}
        >
          📊 Live Traffic &amp; SEO Dashboards (Bot-Filtered &amp; Accurate)
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.1rem',
          }}
        >
          {/* Google Analytics 4 Card */}
          <div
            style={{
              background: 'linear-gradient(145deg, #111827, #0f172a)',
              border: '1px solid rgba(251, 191, 36, 0.35)',
              borderRadius: '14px',
              padding: '1.35rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fde68a' }}>
                  📈 Google Analytics 4 (GA4)
                </span>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '0.2rem 0.55rem',
                    borderRadius: '999px',
                    background: 'rgba(16, 185, 129, 0.18)',
                    color: '#6ee7b7',
                    border: '1px solid rgba(16, 185, 129, 0.4)',
                  }}
                >
                  LIVE · G-7GX263NM76
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                Best for deep visitor insights: real-time active users, cities &amp; states, time spent on photos, social media referrers, and engagement. Sign in as <strong>themeadowlens@gmail.com</strong>.
              </p>
            </div>
            <a
              href={GA4_DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                textAlign: 'center',
                padding: '0.65rem 1rem',
                borderRadius: '8px',
                background: '#d97706',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.84rem',
                textDecoration: 'none',
              }}
            >
              Open Google Analytics 4 ↗
            </a>
          </div>

          {/* Vercel Web Analytics Card */}
          <div
            style={{
              background: 'linear-gradient(145deg, #111827, #0f172a)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              borderRadius: '14px',
              padding: '1.35rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#6ee7b7' }}>
                  ▲ Vercel Web Analytics
                </span>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '0.2rem 0.55rem',
                    borderRadius: '999px',
                    background: 'rgba(16, 185, 129, 0.18)',
                    color: '#6ee7b7',
                    border: '1px solid rgba(16, 185, 129, 0.4)',
                  }}
                >
                  LIVE · PRO
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                Best for quick daily check-ins: privacy-first, bot-filtered Visitors, Page Views, Top Pages, Referrers, Countries, and Mobile vs. Desktop breakdown.
              </p>
            </div>
            <a
              href={VERCEL_ANALYTICS_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                textAlign: 'center',
                padding: '0.65rem 1rem',
                borderRadius: '8px',
                background: '#059669',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.84rem',
                textDecoration: 'none',
              }}
            >
              Open Vercel Web Analytics ↗
            </a>
          </div>

          {/* Google Search Console Card */}
          <div
            style={{
              background: 'linear-gradient(145deg, #111827, #0f172a)',
              border: '1px solid rgba(96, 165, 250, 0.35)',
              borderRadius: '14px',
              padding: '1.35rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#93c5fd' }}>
                  🔍 Google Search Console
                </span>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '0.2rem 0.55rem',
                    borderRadius: '999px',
                    background: 'rgba(59, 130, 246, 0.2)',
                    color: '#93c5fd',
                    border: '1px solid rgba(59, 130, 246, 0.4)',
                  }}
                >
                  3,028 URLs
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                Best for Google SEO: see the exact search terms people type to find your photos, Google impressions, clicks, average rank, and indexing status.
              </p>
            </div>
            <a
              href={GSC_DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                textAlign: 'center',
                padding: '0.65rem 1rem',
                borderRadius: '8px',
                background: '#2563eb',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.84rem',
                textDecoration: 'none',
              }}
            >
              Open Google Search Console ↗
            </a>
          </div>
        </div>
      </div>

      {/* 2. SANITY CLOUD GALLERY & STORAGE METRICS */}
      <div>
        <div
          style={{
            fontSize: '0.8rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#94a3b8',
            marginBottom: '0.85rem',
          }}
        >
          🗄️ Sanity Cloud Gallery Inventory &amp; Asset Storage
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '1rem',
            marginBottom: '1.25rem',
          }}
        >
          {[
            { label: 'Published Artworks', value: data.loading ? '—' : data.publishedCount.toLocaleString(), color: '#34d399' },
            { label: 'Unassigned Warehouse', value: data.loading ? '—' : data.warehouseCount.toLocaleString(), color: '#fbbf24' },
            { label: 'Active Venues & Sub-Venues', value: data.loading ? '—' : data.venueCount.toLocaleString(), color: '#60a5fa' },
            { label: 'Collector Inquiries', value: data.loading ? '—' : data.leadCount.toLocaleString(), color: '#c084fc' },
            { label: 'Total Image Assets', value: data.loading ? '—' : data.storageCount.toLocaleString(), color: '#e2e8f0' },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                background: '#111827',
                border: '1px solid #1e293b',
                borderRadius: '12px',
                padding: '1.15rem 1.25rem',
              }}
            >
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.45rem' }}>
                {stat.label}
              </div>
              <div style={{ fontSize: '1.85rem', fontWeight: 700, color: stat.color }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Storage Usage Progress Bar */}
        <div
          style={{
            background: '#111827',
            border: '1px solid #1e293b',
            borderRadius: '12px',
            padding: '1.25rem 1.4rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.6rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f1f5f9' }}>
              Sanity Cloud Image Asset Storage (Free Tier: 100 GB Included)
            </div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#34d399' }}>
              {data.loading ? 'Calculating...' : `${gbUsed} GB / ${gbLimit.toFixed(0)} GB (${percentage.toFixed(1)}%)`}
            </div>
          </div>
          <div style={{ width: '100%', height: '10px', background: '#1e293b', borderRadius: '999px', overflow: 'hidden' }}>
            <div
              style={{
                width: `${Math.max(percentage, 1)}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #10b981, #34d399)',
                borderRadius: '999px',
                transition: 'width 0.4s ease',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
