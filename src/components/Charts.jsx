import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';

const tooltipStyle = { border: '1px solid #e7ebe4', borderRadius: 12, boxShadow: '0 8px 24px rgba(30,50,25,.08)', fontSize: 12 };

export function MoistureChart({ data }) {
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height={245}>
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
          <defs><linearGradient id="moistureFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4c9b68" stopOpacity={0.22} /><stop offset="100%" stopColor="#4c9b68" stopOpacity={0.01} /></linearGradient></defs>
          <CartesianGrid stroke="#edf0eb" strokeDasharray="4 5" vertical={false} />
          <XAxis dataKey="time" tickLine={false} axisLine={false} tick={{ fill: '#899389', fontSize: 11 }} dy={10} />
          <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fill: '#899389', fontSize: 11 }} />
          <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, 'Soil moisture']} />
          <Area type="monotone" dataKey="moisture" stroke="#438d5c" strokeWidth={2.6} fill="url(#moistureFill)" activeDot={{ r: 5, fill: '#438d5c', stroke: '#fff', strokeWidth: 2 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ClimateChart({ data }) {
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height={245}>
        <LineChart data={data} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
          <CartesianGrid stroke="#edf0eb" strokeDasharray="4 5" vertical={false} />
          <XAxis dataKey="time" tickLine={false} axisLine={false} tick={{ fill: '#899389', fontSize: 11 }} dy={10} />
          <YAxis yAxisId="left" tickLine={false} axisLine={false} tick={{ fill: '#899389', fontSize: 11 }} />
          <YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} tick={{ fill: '#899389', fontSize: 11 }} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 11, paddingTop: 10 }} />
          <Line yAxisId="left" type="monotone" dataKey="temperature" name="Temperature °C" stroke="#e39a4d" strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} />
          <Line yAxisId="right" type="monotone" dataKey="humidity" name="Humidity %" stroke="#5d91c8" strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
