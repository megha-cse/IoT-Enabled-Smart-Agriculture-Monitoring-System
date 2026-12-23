# AgriSense — IoT-Enabled Smart Agriculture Monitoring System

A responsive frontend dashboard prototype for monitoring agricultural conditions.

## Current scope
- Soil moisture, temperature, humidity and light intensity overview
- Sample trend charts and sensor readings
- Irrigation status and demo-only pump control
- Alerts and recent activity
- Responsive sidebar navigation

> **Prototype notice:** All readings are sample/demo values. No ESP32, sensors, MQTT broker, cloud database, relay or water pump is connected yet. The pump control is a visual demonstration only.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed in the terminal (usually http://localhost:5173).

## Build
```bash
npm run build
```

## Planned future work
1. Connect ESP32 and physical sensors.
2. Publish sensor data using MQTT.
3. Connect a backend/cloud data store.
4. Replace sample values with live sensor readings.
5. Implement safe relay-based irrigation control.
6. Add historical storage, alerts, calibration and field testing.

## Tech stack
React, Vite, Recharts, Lucide React and CSS.
