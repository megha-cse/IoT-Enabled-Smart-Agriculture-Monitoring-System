import { useState } from 'react';
import { Droplets, Sprout, Waves, Power, ChevronRight, Wifi, Cloud, Leaf, RefreshCw, BellRing } from 'lucide-react';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import MetricCard from './components/MetricCard.jsx';
import { MoistureChart, ClimateChart } from './components/Charts.jsx';
import ActivityPanel from './components/ActivityPanel.jsx';
import AlertsPanel from './components/AlertsPanel.jsx';
import { moistureData, climateData, initialAlerts, activities } from './data/sampleData.js';

export default function App() {
  const [active, setActive] = useState('Overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [pumpOn, setPumpOn] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('Just now');

  const navigate = (label) => setActive(label);

  return (
    <div className="app-shell">
      <Sidebar active={active} onNavigate={navigate} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="main-area">
        <Header onMenu={() => setMenuOpen(true)} />
        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot" /> SMART AGRICULTURE PLATFORM</div>
              <h1>Good afternoon, Megha <span className="wave">✳</span></h1>
              <p>Here's what's happening across your farm today.</p>
            </div>
            <button className="refresh-button" onClick={() => setLastUpdated('A moment ago')}><RefreshCw size={15} /> Refresh data</button>
          </section>

          <div className="demo-notice"><span className="notice-dot" /><strong>Demo environment</strong><span>Displaying sample sensor readings — hardware is not connected.</span><span className="updated">Updated {lastUpdated}</span></div>

          <section className="section-block">
            <div className="section-title-row"><div><h2>Field overview</h2><p>Your environment at a glance</p></div><button className="filter-button">Field Zone A <ChevronRight size={15} /></button></div>
            <div className="metrics-grid">
              <MetricCard title="Soil moisture" value="65" unit="%" note="Optimal range 50–75%" trend="+4.2%" icon="Droplets" tone="green" progress={65} />
              <MetricCard title="Temperature" value="28" unit="°C" note="Within normal range" trend="-1.8%" icon="Thermometer" tone="orange" progress={56} />
              <MetricCard title="Humidity" value="72" unit="%" note="Target range 60–80%" trend="+2.5%" icon="CloudSun" tone="blue" progress={72} />
              <MetricCard title="Light intensity" value="850" unit=" lx" note="Good daylight level" trend="+6.1%" icon="Sun" tone="yellow" progress={85} />
            </div>
          </section>

          <section className="charts-grid section-block">
            <div className="panel chart-panel">
              <div className="panel-heading">
                <div><h3>Soil moisture trend</h3><p>Moisture variation throughout the day</p></div>
                <span className="chart-legend"><i /> Moisture (%)</span>
              </div>
              <MoistureChart data={moistureData} />
              <div className="chart-foot"><span><strong>65%</strong> current moisture</span><span className="positive-label">Healthy level</span></div>
            </div>
            <div className="panel chart-panel">
              <div className="panel-heading">
                <div><h3>Temperature & humidity</h3><p>Daily climate conditions</p></div>
                <span className="period-label">TODAY</span>
              </div>
              <ClimateChart data={climateData} />
              <div className="chart-foot"><span><strong>28°C</strong> current temperature</span><span className="positive-label">Stable conditions</span></div>
            </div>
          </section>

          <section className="lower-grid section-block">
            <div className="panel irrigation-panel">
              <div className="panel-heading"><div><h3>Irrigation control</h3><p>Monitor your watering system</p></div><span className="demo-tag">DEMO ONLY</span></div>
              <div className="irrigation-status">
                <div className={`pump-illustration ${pumpOn ? 'pump-active' : ''}`}><Waves size={29} /><span className="pump-pulse" /></div>
                <div><span className="status-caption">PUMP STATUS</span><h2>{pumpOn ? 'Running' : 'Standby'}</h2><p>{pumpOn ? 'Demo control is switched on.' : 'The irrigation system is currently idle.'}</p></div>
              </div>
              <button className={`pump-button ${pumpOn ? 'pump-button-on' : ''}`} onClick={() => setPumpOn(!pumpOn)}><Power size={16} /> Turn pump {pumpOn ? 'OFF' : 'ON'}</button>
              <p className="control-disclaimer">Visual simulation only. No physical pump is connected.</p>
            </div>

            <AlertsPanel alerts={initialAlerts} />
          </section>

          <section className="section-block">
            <ActivityPanel activities={activities} />
          </section>

          <footer className="footer"><span>© 2026 AgriSense Dashboard</span><span><Wifi size={13} /> Frontend prototype <i /> <Leaf size={13} /> Growing a smarter future</span></footer>
        </div>
      </main>
    </div>
  );
}
