export const moistureData = [
  { time: '06:00', moisture: 48 },
  { time: '08:00', moisture: 52 },
  { time: '10:00', moisture: 61 },
  { time: '12:00', moisture: 58 },
  { time: '14:00', moisture: 66 },
  { time: '16:00', moisture: 63 },
  { time: '18:00', moisture: 69 },
  { time: '20:00', moisture: 65 }
];

export const climateData = [
  { time: '06:00', temperature: 22, humidity: 82 },
  { time: '08:00', temperature: 24, humidity: 78 },
  { time: '10:00', temperature: 27, humidity: 73 },
  { time: '12:00', temperature: 30, humidity: 65 },
  { time: '14:00', temperature: 31, humidity: 61 },
  { time: '16:00', temperature: 29, humidity: 66 },
  { time: '18:00', temperature: 26, humidity: 72 },
  { time: '20:00', temperature: 24, humidity: 76 }
];

export const initialAlerts = [
  { id: 1, level: 'warning', title: 'Light intensity is high', detail: 'Current reading is above the preferred afternoon range.', time: '12 min ago' },
  { id: 2, level: 'success', title: 'Soil moisture is healthy', detail: 'Moisture level is currently within the demo target range.', time: '35 min ago' },
  { id: 3, level: 'info', title: 'Sensor check completed', detail: 'All simulated sensor readings are available.', time: '1 hr ago' }
];

export const activities = [
  { id: 1, title: 'Soil moisture reading updated', detail: 'Field Zone A · Sample sensor', time: '10:42 AM', type: 'droplet' },
  { id: 2, title: 'Temperature reading updated', detail: 'Field Zone A · Sample sensor', time: '10:38 AM', type: 'thermometer' },
  { id: 3, title: 'Irrigation mode checked', detail: 'Manual demo mode · No pump connected', time: '10:30 AM', type: 'activity' }
];
