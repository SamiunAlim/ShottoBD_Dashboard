import { GlassCard } from '../shared/GlassCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { month: 'Aug', reports: 856, resolved: 534 },
  { month: 'Sep', reports: 934, resolved: 612 },
  { month: 'Oct', reports: 1023, resolved: 689 },
  { month: 'Nov', reports: 1145, resolved: 734 },
  { month: 'Dec', reports: 1289, resolved: 823 },
  { month: 'Jan', reports: 1434, resolved: 945 },
  { month: 'Feb', reports: 1523, resolved: 1012 },
  { month: 'Mar', reports: 1687, resolved: 1098 }
];

export function TrendChart({ district }) {
  return (
    <GlassCard className="p-6 sm:p-8">
      <h3 className="text-xl font-bold text-foreground mb-6">Monthly Trend</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis
              dataKey="month"
              stroke="#8b9dc3"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#8b9dc3"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 28, 48, 0.9)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                color: '#e8edf4'
              }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="line"
              wrapperStyle={{
                fontSize: '12px',
                color: '#8b9dc3'
              }}
            />
            <Line
              type="monotone"
              dataKey="reports"
              stroke="#00C853"
              strokeWidth={2}
              dot={{ fill: '#00C853', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="resolved"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: '#3b82f6', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
