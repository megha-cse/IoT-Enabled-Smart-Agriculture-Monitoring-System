
import { useState } from "react";
import {
  LayoutDashboard, Sprout, Droplets, Thermometer, Wind, Sun,
  CloudSun, Bell, Search, ChevronDown, ChevronRight, Menu,
  Leaf, Activity, Gauge, Zap, Power, CalendarDays, MapPin,
  ArrowUpRight, ArrowDownRight, CircleAlert, CheckCircle2,
  Clock, Settings, HelpCircle, Waves, Tractor, BarChart3
} from "lucide-react";

import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell
} from "recharts";

const moistureData = [
  { time: "06 AM", moisture: 48 },
  { time: "08 AM", moisture: 54 },
  { time: "10 AM", moisture: 61 },
  { time: "12 PM", moisture: 68 },
  { time: "02 PM", moisture: 65 },
  { time: "04 PM", moisture: 72 },
  { time: "06 PM", moisture: 65 },
  { time: "08 PM", moisture: 69 },
];

const climateData = [
  { time: "06 AM", temp: 21, humidity: 82 },
  { time: "08 AM", temp: 23, humidity: 78 },
  { time: "10 AM", temp: 26, humidity: 73 },
  { time: "12 PM", temp: 29, humidity: 68 },
  { time: "02 PM", temp: 31, humidity: 63 },
  { time: "04 PM", temp: 28, humidity: 70 },
  { time: "06 PM", temp: 25, humidity: 76 },
];

const waterData = [
  { day: "Mon", water: 320 },
  { day: "Tue", water: 280 },
  { day: "Wed", water: 390 },
  { day: "Thu", water: 310 },
  { day: "Fri", water: 420 },
  { day: "Sat", water: 350 },
  { day: "Sun", water: 290 },
];

const crops = [
  { name: "Wheat", area: "12 acres", health: 92, status: "Excellent", color: "#16a36a" },
  { name: "Rice", area: "8 acres", health: 78, status: "Good", color: "#d9a441" },
  { name: "Maize", area: "6 acres", health: 85, status: "Healthy", color: "#16a36a" },
];

const activities = [
  { icon: Droplets, title: "Irrigation cycle completed", detail: "North Field · Zone A", time: "10:42 AM", color: "blue" },
  { icon: Activity, title: "Soil moisture updated", detail: "South Field · 65%", time: "10:15 AM", color: "green" },
  { icon: CircleAlert, title: "Humidity level changed", detail: "East Field · Monitoring", time: "09:48 AM", color: "orange" },
  { icon: CheckCircle2, title: "System health check", detail: "All systems operational", time: "09:00 AM", color: "green" },
];

function MetricCard({ title, value, unit, icon: Icon, color, change, positive, note }) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <div className={`metric-icon ${color}`}><Icon size={21} /></div>
        <span className={`metric-change ${positive ? "up" : "down"}`}>
          {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </span>
      </div>
      <p className="metric-label">{title}</p>
      <div className="metric-value">{value}<span>{unit}</span></div>
      <p className="metric-note">{note}</p>
    </div>
  );
}

function App() {
  const [active, setActive] = useState("Overview");
  const [pumpOn, setPumpOn] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Field Monitoring", icon: Sprout },
    { label: "Irrigation", icon: Droplets },
    { label: "Crop Health", icon: Leaf },
    { label: "Analytics", icon: BarChart3 },
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-logo"><Sprout size={25} /></div>
          <div>
            <h2>AgriSense</h2>
            <span>SMART FARMING</span>
          </div>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}>×</button>
        </div>

        <div className="farm-selector">
          <div className="farm-avatar"><Tractor size={20} /></div>
          <div className="farm-info">
            <strong>Green Valley Farm</strong>
            <span><MapPin size={12} /> Karnataka, India</span>
          </div>
          <ChevronDown size={16} />
        </div>

        <p className="nav-heading">WORKSPACE</p>
        <nav className="nav-list">
          {navItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${active === label ? "active" : ""}`}
              onClick={() => { setActive(label); setSidebarOpen(false); }}
            >
              <Icon size={19} />
              <span>{label}</span>
              {label === "Overview" && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>

        <p className="nav-heading management-heading">MANAGEMENT</p>
        <nav className="nav-list">
          <button className="nav-item" onClick={() => setActive("Weather")}>
            <CloudSun size={19} /><span>Weather</span>
          </button>
          <button className="nav-item" onClick={() => setActive("Reports")}>
            <BarChart3 size={19} /><span>Reports</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon"><HelpCircle size={19} /></div>
            <strong>Need assistance?</strong>
            <p>Explore your farm management tools.</p>
            <button onClick={() => setActive("Help")}>Help center <ArrowUpRight size={14} /></button>
          </div>
          <button className="nav-item settings-item" onClick={() => setActive("Settings")}>
            <Settings size={19} /><span>Settings</span>
          </button>
          <div className="profile">
            <div className="profile-avatar">M</div>
            <div className="profile-info"><strong>Farm Administrator</strong><span>Administrator</span></div>
            <ChevronDown size={16} />
          </div>
        </div>
      </aside>

      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setSidebarOpen(true)}><Menu size={22} /></button>
            <div className="breadcrumb">Workspace <ChevronRight size={14} /> <strong>{active}</strong></div>
          </div>
          <div className="topbar-right">
            <div className="search-box"><Search size={17} /><input placeholder="Search anything..." /></div>
            <button className="icon-button notification-button"><Bell size={19} /><i /></button>
            <div className="top-date"><CalendarDays size={16} /> December 23, 2026</div>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="live-dot" /> FARM OVERVIEW</div>
              <h1>{active === "Overview" ? "Good afternoon, Megha!" : active}</h1>
              <p>Here's what's happening across your farm today.</p>
            </div>
            <div className="welcome-actions">
              <button className="outline-button"><CalendarDays size={16} /> Last 7 days <ChevronDown size={15} /></button>
              <button className="primary-button" onClick={() => setActive("Field Monitoring")}><Activity size={17} /> View field details</button>
            </div>
          </section>

          <section className="weather-banner">
            <div className="weather-main">
              <div className="weather-symbol"><CloudSun size={37} /></div>
              <div><span>LOCAL WEATHER</span><h2>28°C <small>Partly Cloudy</small></h2><p>Ideal conditions for crop monitoring</p></div>
            </div>
            <div className="weather-stat"><Droplets size={19} /><div><span>Humidity</span><strong>72%</strong></div></div>
            <div className="weather-stat"><Wind size={19} /><div><span>Wind speed</span><strong>12 km/h</strong></div></div>
            <div className="weather-stat"><Sun size={19} /><div><span>UV Index</span><strong>Moderate</strong></div></div>
            <div className="weather-location"><MapPin size={15} /> Karnataka, India</div>
          </section>

          <div className="section-heading">
            <div><h2>Live farm conditions</h2><p>Sensor readings across your agricultural fields</p></div>
            <span className="updated-label"><span className="live-dot" /> Updated just now</span>
          </div>

          <section className="metrics-grid">
            <MetricCard title="Soil Moisture" value="65" unit="%" icon={Droplets} color="blue" change="+5.2%" positive note="Optimal soil moisture" />
            <MetricCard title="Temperature" value="28" unit="°C" icon={Thermometer} color="orange" change="-2.1%" positive={false} note="Within normal range" />
            <MetricCard title="Air Humidity" value="72" unit="%" icon={Wind} color="purple" change="+3.8%" positive note="Good humidity level" />
            <MetricCard title="Light Intensity" value="850" unit=" lx" icon={Sun} color="yellow" change="+8.4%" positive note="Sufficient sunlight" />
          </section>

          <section className="charts-grid">
            <div className="panel moisture-panel">
              <div className="panel-header">
                <div><h3>Soil moisture trends</h3><p>Moisture levels throughout the day</p></div>
                <button className="small-select">Today <ChevronDown size={14} /></button>
              </div>
              <div className="chart-legend"><span><i className="legend-blue" /> Soil moisture</span><strong>65%</strong></div>
              <div className="chart-area">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={moistureData} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}>
                    <defs><linearGradient id="moistureFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#249e72" stopOpacity={0.23} /><stop offset="100%" stopColor="#249e72" stopOpacity={0.01} /></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 4" vertical={false} stroke="#edf1ed" />
                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#89968d", fontSize: 11 }} />
                    <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: "#89968d", fontSize: 11 }} />
                    <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e7eee8", fontSize: 12 }} />
                    <Area type="monotone" dataKey="moisture" stroke="#15976a" strokeWidth={2.5} fill="url(#moistureFill)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-footer"><span><i className="status-dot green-dot" /> Optimal range: 50–80%</span><span>Source: Soil sensor</span></div>
            </div>

            <div className="panel climate-panel">
              <div className="panel-header"><div><h3>Climate overview</h3><p>Temperature & humidity patterns</p></div><button className="more-button">•••</button></div>
              <div className="climate-legend"><span><i className="legend-orange" /> Temperature</span><span><i className="legend-purple" /> Humidity</span></div>
              <div className="chart-area">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={climateData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 4" vertical={false} stroke="#edf1ed" />
                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#89968d", fontSize: 10 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: "#89968d", fontSize: 11 }} />
                    <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e7eee8", fontSize: 12 }} />
                    <Area type="monotone" dataKey="temp" stroke="#e9a34d" strokeWidth={2.5} fill="#e9a34d" fillOpacity={0.08} />
                    <Area type="monotone" dataKey="humidity" stroke="#8b79d8" strokeWidth={2.5} fill="#8b79d8" fillOpacity={0.08} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-footer"><span>Daily climate conditions</span><span>Source: Climate sensor</span></div>
            </div>
          </section>

          <section className="lower-grid">
            <div className="panel crop-panel">
              <div className="panel-header"><div><h3>Crop health overview</h3><p>Health status across your fields</p></div><button className="text-link" onClick={() => setActive("Crop Health")}>View all <ArrowUpRight size={14} /></button></div>
              <div className="crop-list">
                {crops.map(crop => (
                  <div className="crop-row" key={crop.name}>
                    <div className="crop-icon"><Sprout size={21} /></div>
                    <div className="crop-details"><strong>{crop.name}</strong><span>{crop.area}</span></div>
                    <div className="crop-progress"><div className="progress-track"><div style={{ width: `${crop.health}%`, background: crop.color }} /></div><span>{crop.health}%</span></div>
                    <span className={`crop-status ${crop.health < 80 ? "status-watch" : ""}`}>{crop.status}</span>
                  </div>
                ))}
              </div>
              <div className="crop-footer"><Leaf size={16} /> Overall crop health <strong>85%</strong></div>
            </div>

            <div className="panel irrigation-panel">
              <div className="panel-header"><div><h3>Irrigation management</h3><p>Water system control</p></div><span className="system-status"><i /> System ready</span></div>
              <div className="pump-card">
                <div className={`pump-icon ${pumpOn ? "pump-active" : ""}`}><Waves size={28} /></div>
                <div className="pump-info"><strong>Main water pump</strong><span>{pumpOn ? "Currently running" : "Currently stopped"}</span></div>
                <button className={`toggle ${pumpOn ? "toggle-on" : ""}`} onClick={() => setPumpOn(!pumpOn)} aria-label="Toggle pump"><span /></button>
              </div>
              <div className="irrigation-stats">
                <div><span>Water usage today</span><strong>1,240 <small>L</small></strong></div>
                <div><span>Last irrigation</span><strong>10:42 <small>AM</small></strong></div>
              </div>
              <div className="irrigation-note"><CheckCircle2 size={15} /> {pumpOn ? "Irrigation system is active." : "Pump is switched off."} Control status is local to this dashboard.</div>
            </div>
          </section>

          <section className="bottom-grid">
            <div className="panel water-panel">
              <div className="panel-header"><div><h3>Water consumption</h3><p>Weekly irrigation usage</p></div><span className="water-total">2,360 L <small>This week</small></span></div>
              <div className="water-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={waterData} margin={{ top: 10, right: 5, left: -22, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 4" vertical={false} stroke="#edf1ed" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#89968d", fontSize: 11 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: "#89968d", fontSize: 11 }} />
                    <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e7eee8", fontSize: 12 }} />
                    <Bar dataKey="water" fill="#48a6c9" radius={[5, 5, 0, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="panel activity-panel">
              <div className="panel-header"><div><h3>Recent activity</h3><p>Latest farm updates</p></div><button className="text-link" onClick={() => setActive("Reports")}>View all <ArrowUpRight size={14} /></button></div>
              <div className="activity-list">
                {activities.map((item, index) => {
                  const Icon = item.icon;
                  return <div className="activity-row" key={index}>
                    <div className={`activity-icon ${item.color}`}><Icon size={17} /></div>
                    <div className="activity-details"><strong>{item.title}</strong><span>{item.detail}</span></div>
                    <span className="activity-time">{item.time}</span>
                  </div>;
                })}
              </div>
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>© 2026 AgriSense · Smart Agriculture Management</span>
            <span><span className="live-dot" /> Farm monitoring dashboard</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
