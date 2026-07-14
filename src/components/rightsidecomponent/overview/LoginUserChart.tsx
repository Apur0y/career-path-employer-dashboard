import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useGetMyJobPostsQuery, useGetStatisticsEmployeeDashboardQuery } from '../../../redux/features/job/jobSlice';
import {  useGetAllMyCandidatesQuery } from '../../../redux/features/candidate/candidateSlice';


// Custom dot for end points
interface CustomDotProps {
  cx?: number;
  cy?: number;
  index?: number;
  dataKey?: string;
}

export default function PerformanceChart() {
  const [isClient, setIsClient] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState('all');

  const {data:staticsData}=useGetStatisticsEmployeeDashboardQuery({})
  console.log(staticsData?.data);
const { data: liveJobs } = useGetMyJobPostsQuery({
  page: 1,
  limit: 1000, // or any number bigger than total
});

const {data:candidates}=useGetAllMyCandidatesQuery({})
console.log(candidates?.data.appliedAt)

  console.log(liveJobs?.data?.data)


const performanceData = [
  { name: 'Jan', sales: 40, revenue: 24, users: 12 },
  { name: 'Feb', sales: 30, revenue: 13, users: 14 },
  { name: 'Mar', sales: 20, revenue: 98, users: 16 },
  { name: 'Apr', sales: 27, revenue: 39, users: 18 },
  { name: 'May', sales: 18, revenue: 48, users: 20 },
  { name: 'Jun', sales: 23, revenue: 38, users: 22 },
  { name: 'Jul', sales: 34, revenue: 43, users: 94 },
  { name: 'Aug', sales: 42, revenue: 52, users: 26 },
  { name: 'Sep', sales: 38, revenue: 48, users: 28 },
  { name: 'Oct', sales: 45, revenue: 55, users: 30 },
  { name: 'Nov', sales: 48, revenue: 62, users: 32 },
  { name: 'Dec', sales: 52, revenue: 68, users: 34 },
];
// Helper function: Convert date to month abbreviation
const formatDateToMonth = (date: string) => {
  return new Date(date).toLocaleString('default', { month: 'short' });
};

// Update performanceData dynamically
performanceData.forEach((monthData) => {
  // Live Jobs → Sales
  const matchingJobs = liveJobs?.data?.data.filter(
    (job: any) => formatDateToMonth(job.createdAt) === monthData.name
  );
  monthData.sales = matchingJobs?.length || 0;

  // Candidates → Revenue
  const matchingCandidates = candidates?.data?.filter(
    (candidate: any) => formatDateToMonth(candidate.appliedAt) === monthData.name
  );
  monthData.revenue = matchingCandidates?.length || 0;
});

  
const CustomDot: React.FC<CustomDotProps> = (props) => {
  const { cx, cy, index, dataKey } = props;

  if (index === performanceData.length - 1) {
    const colors = {
      sales: '#10b981',
      revenue: '#f59e0b',
      users: '#8b5cf6'
    };
    
    return (
      <circle
        cx={cx}
        cy={cy}
        r={5}
        stroke={colors[dataKey as keyof typeof colors]}
        strokeWidth={2}
        fill="white"
      />
    );
  } else if (index === 0) {
    const colors = {
      sales: '#10b981',
      revenue: '#f59e0b',
      users: '#8b5cf6'
    };
    
    return (
      <circle
        cx={cx}
        cy={cy}
        r={4}
        stroke={colors[dataKey as keyof typeof colors]}
        strokeWidth={2}
        fill="white"
      />
    );
  }
  return null;
};


  

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="w-full h-[500px] p-4 flex items-center justify-center bg-gray-50 rounded-lg">
        <div className="text-gray-500">Loading chart...</div>
      </div>
    );
  }

  return (
    <div className="w-full h-[500px] p-6 rounded-lg bg-white  border border-gray-200">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Live Job</h2>
        <div className="flex items-center gap-4">
          <select
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
            className="px-4 py-2 border bg-primary text-white rounded-md border-primary "
          >
            <option value="all">All</option>
            <option value="sales">Live Jobs</option>
            <option value="revenue">Application</option>
          
          </select>
         
        </div>
      </div>

      <ResponsiveContainer width="100%" height="85%">
        <LineChart
          data={performanceData}
          margin={{ top: 20, right: 30, bottom: 20, left: 20 }}
        >
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke="#e5e7eb"
            horizontal={true}
            vertical={false}
          />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#6b7280' }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#6b7280' }}
            label={{
              value: 'Value',
              angle: -90,
              position: 'insideLeft',
              style: { textAnchor: 'middle' }
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }}
            formatter={(value, name) => [
              new Intl.NumberFormat().format(value as number),
              name === 'sales' ? 'Application' : name === 'revenue' ? 'Applicants' : 'Count'
            ]}
          />
          <Legend 
            align="center"
            verticalAlign="top"
            wrapperStyle={{ paddingBottom: '20px' }}
          />
          
          {(selectedMetric === 'all' || selectedMetric === 'sales') && (
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#10b981"
              strokeWidth={3}
              name="Live Jobs"
              dot={<CustomDot dataKey="sales" />}
              activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2, fill: 'white' }}
              isAnimationActive={true}
            />
          )}
          
          {(selectedMetric === 'all' || selectedMetric === 'revenue') && (
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#FF0000"
              strokeWidth={3}
              name="Applications"
              dot={<CustomDot dataKey="revenue" />}
              activeDot={{ r: 6, stroke: '#f59e0b', strokeWidth: 2, fill: 'white' }}
              isAnimationActive={true}
            />
          )}
          


        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}