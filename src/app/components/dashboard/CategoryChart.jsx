import { GlassCard } from '../shared/GlassCard';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const data = [
  { name: 'Police Harassment', value: 2847, color: '#3b82f6' },
  { name: 'Bribery', value: 2534, color: '#00C853' },
  { name: 'Land Issues', value: 1923, color: '#8b5cf6' },
  { name: 'Hospital Overcharge', value: 1678, color: '#f59e0b' },
  { name: 'Extortion', value: 1456, color: '#ef4444' },
  { name: 'Other', value: 2409, color: '#6b7280' }
];

export function CategoryChart({ district }) {
  return (
    <GlassCard className="p-6 sm:p-8">
      <h3 className="text-xl font-bold text-foreground mb-6">Reports by Category</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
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
              iconType="circle"
              wrapperStyle={{
                fontSize: '12px',
                color: '#8b9dc3'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
