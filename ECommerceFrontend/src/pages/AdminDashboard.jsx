import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AdminDashboard() {
  const [userName, setUserName] = useState("Administrator");
  const [timeRange, setTimeRange] = useState("7d");

  useEffect(() => {
    const name = localStorage.getItem("userName") || "Administrator";
    setUserName(name);
  }, []);

  const chartData = [
    { day: "Mon", revenue: 12000 },
    { day: "Tue", revenue: 19000 },
    { day: "Wed", revenue: 15000 },
    { day: "Thu", revenue: 26000 },
    { day: "Fri", revenue: 32000 },
    { day: "Sat", revenue: 28000 },
    { day: "Sun", revenue: 41000 },
  ];

  const topCategories = [
    { name: "Electronics", percentage: 78, revenue: "₹1,12,000", color: "#4f46e5" },
    { name: "Fashion & Wearables", percentage: 62, revenue: "₹84,500", color: "#ec4899" },
    { name: "Home & Kitchen", percentage: 45, revenue: "₹52,100", color: "#10b981" },
    { name: "Beauty & Personal Care", percentage: 30, revenue: "₹31,000", color: "#f59e0b" },
  ];

  const recentLogs = [
    { id: 1, text: "Order #ORD-9821 successfully dispatched", time: "2 mins ago" },
    { id: 2, text: "New customer signed up (rahul@example.com)", time: "14 mins ago" },
    { id: 3, text: "Stock warning: Wireless Headphones < 5 items", time: "1 hour ago" },
    { id: 4, text: "Return claim requested for #ORD-9712", time: "3 hours ago" },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* HEADER */}
        <header style={styles.header}>
          <div>
            <div style={styles.breadcrumb}>ADMIN DASHBOARD / ANALYTICS</div>
            <h1 style={styles.headerTitle}>Executive Overview</h1>
            <p style={styles.headerSubtitle}>Real-time sales performance and store insights.</p>
          </div>
          <div style={styles.headerRight}>
            <div style={styles.timeFilter}>
              {["24h", "7d", "30d", "1y"].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  style={{
                    ...styles.filterBtn,
                    ...(timeRange === range ? styles.filterBtnActive : {}),
                  }}
                >
                  {range.toUpperCase()}
                </button>
              ))}
            </div>
            <div style={styles.profileBadge}>
              <span style={styles.statusDot}></span> {userName}
            </div>
          </div>
        </header>

        {/* METRICS ROW */}
        <div style={styles.kpiGrid}>
          <KPICard title="Total Revenue" value="₹2,28,000" change="+18.4%" positive={true} icon="💳" />
          <KPICard title="Total Orders" value="571" change="+12.1%" positive={true} icon="📦" />
          <KPICard title="Avg Order Value" value="₹1,850" change="-2.3%" positive={false} icon="📊" />
          <KPICard title="Conversion Rate" value="3.42%" change="+0.8%" positive={true} icon="🎯" />
        </div>

        {/* ANALYTICS GRAPH & TOP CATEGORIES */}
        <div style={styles.mainAnalyticsGrid}>
          
          {/* REVENUE GRAPH */}
          <div style={styles.graphCard}>
            <div style={styles.cardHeaderBetween}>
              <div>
                <h3 style={styles.cardTitle}>Revenue & Sales Trend</h3>
                <p style={styles.cardSubtitle}>Daily breakdown for selected time range</p>
              </div>
              <span style={styles.graphBadge}>📈 Live Trend</span>
            </div>

            {/* SVG Area Chart Graph */}
            <div style={styles.chartContainer}>
              <svg viewBox="0 0 500 150" style={styles.svgChart}>
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                
                {/* Background Area Fill */}
                <path
                  d="M 10,130 Q 80,100 150,110 T 290,50 T 430,70 T 490,10 L 490,140 L 10,140 Z"
                  fill="url(#chartGradient)"
                />
                
                {/* Smooth Curve Line */}
                <path
                  d="M 10,130 Q 80,100 150,110 T 290,50 T 430,70 T 490,10"
                  fill="none"
                  stroke="#4f46e5"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Data Points */}
                {[[10, 130], [90, 102], [170, 110], [250, 75], [330, 50], [410, 70], [490, 10]].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="4" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.5" />
                ))}
              </svg>

              {/* X-Axis Labels */}
              <div style={styles.chartXLabels}>
                {chartData.map((d, i) => (
                  <span key={i} style={styles.xLabel}>{d.day}</span>
                ))}
              </div>
            </div>
          </div>

          {/* TOP CATEGORIES BREAKDOWN */}
          <div style={styles.categoryCard}>
            <h3 style={styles.cardTitle}>Top Category Sales</h3>
            <p style={styles.cardSubtitle}>Revenue distribution by segment</p>

            <div style={styles.categoryList}>
              {topCategories.map((cat, idx) => (
                <div key={idx} style={styles.catItem}>
                  <div style={styles.catHeader}>
                    <span style={styles.catName}>{cat.name}</span>
                    <span style={styles.catRevenue}>{cat.revenue}</span>
                  </div>
                  <div style={styles.progressBarTrack}>
                    <div
                      style={{
                        ...styles.progressBarFill,
                        width: `${cat.percentage}%`,
                        background: cat.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* BOTTOM SECTION: NAVIGATION & LOGS */}
        <div style={styles.bottomGrid}>

          {/* MANAGEMENT QUICK LINKS */}
          <div style={styles.navGridCard}>
            <h3 style={styles.cardTitle}>Quick Store Management</h3>
            <div style={styles.quickNavButtons}>
              <NavButton icon="📦" label="Products" link="/admin/products" count="342" />
              <NavButton icon="🏷️" label="Categories" link="/admin/categories" count="12" />
              <NavButton icon="🛒" label="Live Carts" link="/admin/carts" count="86" />
              <NavButton icon="🚚" label="Shipments" link="/admin/shipping" count="18" />
              <NavButton icon="↩️" label="Returns" link="/admin/returns" count="3" />
              <NavButton icon="👥" label="Users" link="/admin/users" count="1.2k" />
            </div>
          </div>

          {/* RECENT ACTIVITY TIMELINE */}
          <div style={styles.activityCard}>
            <h3 style={styles.cardTitle}>Activity Feed</h3>
            <div style={styles.timeline}>
              {recentLogs.map((log) => (
                <div key={log.id} style={styles.timelineItem}>
                  <span style={styles.timelineDot}></span>
                  <div style={styles.timelineContent}>
                    <p style={styles.timelineText}>{log.text}</p>
                    <span style={styles.timelineTime}>{log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

/* HELPER COMPONENTS */

function KPICard({ title, value, change, positive, icon }) {
  return (
    <div style={styles.kpiCard}>
      <div style={styles.kpiHeader}>
        <span style={styles.kpiTitle}>{title}</span>
        <span style={styles.kpiIcon}>{icon}</span>
      </div>
      <div style={styles.kpiBody}>
        <h2 style={styles.kpiValue}>{value}</h2>
        <span
          style={{
            ...styles.kpiBadge,
            background: positive ? "#dcfce7" : "#fee2e2",
            color: positive ? "#15803d" : "#b91c1c",
          }}
        >
          {change}
        </span>
      </div>
    </div>
  );
}

function NavButton({ icon, label, link, count }) {
  return (
    <Link to={link} style={styles.navBtn}>
      <div style={styles.navBtnLeft}>
        <span style={styles.navBtnIcon}>{icon}</span>
        <span style={styles.navBtnLabel}>{label}</span>
      </div>
      <span style={styles.navBtnCount}>{count}</span>
    </Link>
  );
}

/* STYLES */

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f8fafc",
    color: "#0f172a",
    padding: "32px 24px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  container: {
    maxWidth: "1280px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "28px",
    flexWrap: "wrap",
    gap: "16px",
  },
  breadcrumb: {
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "1px",
    color: "#4f46e5",
    marginBottom: "4px",
  },
  headerTitle: {
    fontSize: "28px",
    fontWeight: "800",
    margin: 0,
    color: "#0f172a",
  },
  headerSubtitle: {
    fontSize: "13px",
    color: "#64748b",
    margin: "4px 0 0 0",
  },
  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  timeFilter: {
    background: "#ffffff",
    padding: "4px",
    borderRadius: "10px",
    display: "flex",
    border: "1px solid #e2e8f0",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
  },
  filterBtn: {
    background: "transparent",
    border: "none",
    color: "#64748b",
    padding: "6px 12px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
  },
  filterBtnActive: {
    background: "#4f46e5",
    color: "#ffffff",
  },
  profileBadge: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#ffffff",
    padding: "8px 16px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    fontSize: "13px",
    fontWeight: "600",
    color: "#334155",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
  },
  statusDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#22c55e",
  },

  /* KPI GRID */
  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
    marginBottom: "28px",
  },
  kpiCard: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "20px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
  },
  kpiHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px",
  },
  kpiTitle: {
    fontSize: "12px",
    color: "#64748b",
    fontWeight: "600",
  },
  kpiIcon: {
    fontSize: "18px",
  },
  kpiBody: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
  },
  kpiValue: {
    fontSize: "22px",
    fontWeight: "800",
    margin: 0,
    color: "#0f172a",
  },
  kpiBadge: {
    fontSize: "11px",
    fontWeight: "700",
    padding: "2px 8px",
    borderRadius: "6px",
  },

  /* MAIN ANALYTICS GRID */
  mainAnalyticsGrid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "20px",
    marginBottom: "28px",
  },
  graphCard: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
  },
  cardHeaderBetween: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "20px",
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#0f172a",
    margin: "0 0 4px 0",
  },
  cardSubtitle: {
    fontSize: "12px",
    color: "#64748b",
    margin: 0,
  },
  graphBadge: {
    fontSize: "11px",
    background: "#e0e7ff",
    color: "#4338ca",
    padding: "4px 10px",
    borderRadius: "20px",
    fontWeight: "600",
  },
  chartContainer: {
    position: "relative",
    width: "100%",
    marginTop: "10px",
  },
  svgChart: {
    width: "100%",
    height: "180px",
    overflow: "visible",
  },
  chartXLabels: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "12px",
    padding: "0 10px",
  },
  xLabel: {
    fontSize: "11px",
    color: "#94a3b8",
    fontWeight: "600",
  },

  /* CATEGORIES CARD */
  categoryCard: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
  },
  categoryList: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    marginTop: "20px",
  },
  catItem: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  catHeader: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "13px",
  },
  catName: {
    color: "#334155",
    fontWeight: "600",
  },
  catRevenue: {
    color: "#64748b",
    fontWeight: "700",
  },
  progressBarTrack: {
    height: "8px",
    background: "#f1f5f9",
    borderRadius: "4px",
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: "4px",
    transition: "width 0.4s ease",
  },

  /* BOTTOM GRID */
  bottomGrid: {
    display: "grid",
    gridTemplateColumns: "1.5fr 1fr",
    gap: "20px",
  },
  navGridCard: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
  },
  quickNavButtons: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "12px",
    marginTop: "16px",
  },
  navBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 14px",
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    color: "#0f172a",
    textDecoration: "none",
  },
  navBtnLeft: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  navBtnIcon: { fontSize: "16px" },
  navBtnLabel: { fontSize: "13px", fontWeight: "600" },
  navBtnCount: {
    fontSize: "11px",
    background: "#e2e8f0",
    color: "#475569",
    padding: "2px 8px",
    borderRadius: "10px",
    fontWeight: "700",
  },

  /* TIMELINE ACTIVITY */
  activityCard: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
  },
  timeline: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    marginTop: "16px",
  },
  timelineItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
  },
  timelineDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#4f46e5",
    marginTop: "6px",
    flexShrink: 0,
  },
  timelineContent: {
    flex: 1,
  },
  timelineText: {
    margin: 0,
    fontSize: "12px",
    color: "#334155",
    lineHeight: "1.4",
  },
  timelineTime: {
    fontSize: "10px",
    color: "#94a3b8",
  },
};

export default AdminDashboard;