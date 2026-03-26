import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  MapPin,
  Calendar,
  Filter,
  Activity,
  PieChart as PieIcon,
  LineChart as LineIcon,
  Car,
  Shield,
  Zap,
  Navigation,
  ChevronRight,
  RefreshCw
} from 'lucide-react';
import DashboardHeader from '../../components/DashboardHeader';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Analytics = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('Today');
  const [loading, setLoading] = useState(false);
  const [customRange, setCustomRange] = useState({ start: '', end: '' });
  
  // Dynamic Simulation Logic
  const generateSimulatedData = (timeRange) => {
    const isToday = timeRange === 'Today';
    const isMonth = timeRange === 'This Month';
    const multiplier = isMonth ? 30 : isToday ? 1 : 7;

    const vehicles = Math.floor(Math.random() * 500) + (500 * multiplier);
    const accidents = Math.floor(Math.random() * 5) + (multiplier === 1 ? Math.floor(Math.random() * 3) : Math.floor(multiplier / 2));
    const roadBlocks = Math.floor(Math.random() * multiplier * 2);
    const ambulances = Math.floor(Math.random() * multiplier * 3);
    const densityLevel = vehicles / multiplier > 1200 ? 'High' : vehicles / multiplier > 600 ? 'Medium' : 'Low';

    // Chart Data Generation
    const labels = isToday 
      ? Array.from({ length: 12 }, (_, i) => `${i * 2}:00`) 
      : isMonth 
        ? Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`)
        : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    const vehicleTrendData = labels.map(() => Math.floor(Math.random() * 1000) + 500);
    const laneDensityData = [
      Math.floor(Math.random() * 90) + 10,
      Math.floor(Math.random() * 90) + 10,
      Math.floor(Math.random() * 90) + 10,
      Math.floor(Math.random() * 90) + 10
    ];

    return {
      metrics: {
        totalVehicles: vehicles,
        avgDensity: densityLevel,
        accidents: accidents,
        roadBlocks: roadBlocks,
        ambulances: ambulances,
        responseTime: (Math.random() * 5 + 5).toFixed(1) + 'm',
        resolutionRate: Math.floor(Math.random() * 15) + 80 + '%'
      },
      charts: {
        trend: {
          labels,
          datasets: [{
            label: 'Vehicle Count',
            data: vehicleTrendData,
            borderColor: '#06b6d4',
            backgroundColor: 'rgba(6, 182, 212, 0.1)',
            fill: true,
            tension: 0.4
          }]
        },
        laneDensity: {
          labels: ['Lane 1', 'Lane 2', 'Lane 3', 'Lane 4'],
          datasets: [{
            label: 'Density %',
            data: laneDensityData,
            backgroundColor: ['#10b981', '#f59e0b', '#ef4444', '#3b82f6'],
            borderRadius: 8
          }]
        },
        incidentBreakdown: {
          labels: ['Accidents', 'Road Blocks', 'Normal'],
          datasets: [{
            data: [accidents, roadBlocks, vehicles - (accidents + roadBlocks)],
            backgroundColor: ['#ef4444', '#f59e0b', '#10b981'],
            borderWidth: 0
          }]
        }
      },
      lanes: [
        { id: 'L-01', vehicles: Math.floor(Math.random() * 300) + 100, density: 'Medium', signal: 'Green' },
        { id: 'L-02', vehicles: Math.floor(Math.random() * 500) + 300, density: 'High', signal: 'Red' },
        { id: 'L-03', vehicles: Math.floor(Math.random() * 200) + 50, density: 'Low', signal: 'Green' },
        { id: 'L-04', vehicles: Math.floor(Math.random() * 400) + 200, density: 'Medium', signal: 'Yellow' }
      ],
      events: [
        { id: 1, type: 'Ambulance detected', location: 'Lane 2', time: '2 mins ago', status: 'Priority set' },
        { id: 2, type: 'Congestion spike', location: 'Lane 4', time: '15 mins ago', status: 'Monitoring' },
        { id: 3, type: 'System check', location: 'All Lanes', time: '45 mins ago', status: 'Healthy' }
      ]
    };
  };

  const [data, setData] = useState(generateSimulatedData('Today'));

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setData(generateSimulatedData(filter));
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [filter]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: 'rgba(255,255,255,0.5)' } },
      x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.5)' } }
    }
  };

  return (
    <div
      className="min-h-screen relative font-sans selection:bg-cyan-500/30"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark overlay — matches theme */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Dashboard Header */}
      <DashboardHeader role="management" />

      <div className="relative z-10 max-w-7xl mx-auto p-6 lg:p-10 text-slate-100 pt-8">
        {/* Header */}
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-black tracking-tight mb-2 flex items-center gap-3">
              <BarChart3 className="text-cyan-500" size={36} />
              Traffic Analytics
            </h1>
            <p className="text-slate-400 font-medium tracking-tight">Monitoring Smart City Infrastructure • Chhatrapati Sambhajinagar</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 bg-slate-900/50 p-2 rounded-2xl border border-slate-800">
            {['Today', 'This Week', 'This Month', 'Custom Range'].map((opt) => (
              <button
                key={opt}
                onClick={() => setFilter(opt)}
                className={`px-5 py-2.5 rounded-xl font-bold transition-all ${
                  filter === opt 
                  ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </header>

        {filter === 'Custom Range' && (
          <div className="flex gap-4 mb-8 bg-slate-900/50 p-4 rounded-2xl border border-slate-800 animate-in fade-in slide-in-from-top-4">
            <input type="date" className="bg-slate-800 border-none rounded-lg px-4 py-2 text-white outline-none focus:ring-2 ring-cyan-500" />
            <span className="text-slate-500 self-center">to</span>
            <input type="date" className="bg-slate-800 border-none rounded-lg px-4 py-2 text-white outline-none focus:ring-2 ring-cyan-500" />
            <button onClick={() => setData(generateSimulatedData('Custom'))} className="bg-slate-800 hover:bg-slate-700 text-cyan-400 px-6 py-2 rounded-lg font-bold">Apply Range</button>
          </div>
        )}

        {/* Overview Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
          {[
            { label: 'Total Vehicles', value: data.metrics.totalVehicles, icon: <Car />, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
            { label: 'Avg Density', value: data.metrics.avgDensity, icon: <Activity />, color: data.metrics.avgDensity === 'High' ? 'text-red-400' : 'text-green-400', bg: 'bg-slate-500/10' },
            { label: 'Accidents', value: data.metrics.accidents, icon: <AlertTriangle />, color: data.metrics.accidents > 5 ? 'text-red-500 font-black animate-pulse' : 'text-yellow-500', bg: 'bg-red-500/10' },
            { label: 'Road Blocks', value: data.metrics.roadBlocks, icon: <Navigation />, color: 'text-orange-400', bg: 'bg-orange-500/10' },
            { label: 'Ambulances', value: data.metrics.ambulances, icon: <Shield />, color: 'text-blue-400', bg: 'bg-blue-500/10' },
          ].map((card, i) => (
            <div key={i} className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 shadow-xl hover:border-slate-700 transition-colors group">
              <div className={`w-12 h-12 rounded-2xl ${card.bg} flex items-center justify-center mb-4 text-2xl`}>
                {React.cloneElement(card.icon, { className: card.color, size: 24 })}
              </div>
              <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">{card.label}</p>
              <h4 className={`text-4xl font-black mt-1 ${card.color}`}>{card.value}</h4>
            </div>
          ))}
        </div>

        {/* Main Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <TrendingUp className="text-cyan-500" />
                Vehicle Traffic Trend
              </h3>
              <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                <div className="flex items-center gap-2"><span className="w-3 h-1 bg-cyan-500 rounded-full"></span> Flow Intensity</div>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <Line data={data.charts.trend} options={chartOptions} />
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 flex flex-col items-center">
            <h3 className="text-xl font-bold flex items-center gap-2 self-start mb-8">
              <PieIcon className="text-orange-500" />
              Incident Breakdown
            </h3>
            <div className="h-[240px] w-full mb-6">
              <Pie data={data.charts.incidentBreakdown} options={{ ...chartOptions, plugins: { legend: { display: false } } }} />
            </div>
            <div className="w-full space-y-3">
              {data.charts.incidentBreakdown.labels.map((label, idx) => (
                <div key={label} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: data.charts.incidentBreakdown.datasets[0].backgroundColor[idx] }}></div>
                    <span className="text-sm font-bold text-slate-300">{label}</span>
                  </div>
                  <span className="text-sm font-black text-white">
                    {Math.round((data.charts.incidentBreakdown.datasets[0].data[idx] / data.charts.incidentBreakdown.datasets[0].data.reduce((a,b)=>a+b,0)) * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Table & Bar Chart Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-8">
              <Zap className="text-yellow-500" />
              Lane-wise Density Analysis
            </h3>
            <div className="h-[300px] w-full">
              <Bar data={data.charts.laneDensity} options={chartOptions} />
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-8 text-white">
              <LineIcon className="text-green-500" />
              Detailed Lane Status
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b border-slate-800">
                    <th className="pb-4 text-slate-500 text-xs font-black uppercase tracking-widest">Lane ID</th>
                    <th className="pb-4 text-slate-500 text-xs font-black uppercase tracking-widest">Vehicles</th>
                    <th className="pb-4 text-slate-500 text-xs font-black uppercase tracking-widest">Density</th>
                    <th className="pb-4 text-slate-500 text-xs font-black uppercase tracking-widest">Signal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {data.lanes.map((lane) => (
                    <tr key={lane.id} className="hover:bg-slate-800/20 transition-colors group">
                      <td className="py-4 font-black text-cyan-500">{lane.id}</td>
                      <td className="py-4 font-bold text-white">{lane.vehicles}</td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${lane.density === 'High' ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
                          {lane.density}
                        </span>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full animate-pulse ${lane.signal === 'Red' ? 'bg-red-500' : lane.signal === 'Yellow' ? 'bg-yellow-500' : 'bg-green-500'}`}></div>
                          <span className="text-xs font-bold text-slate-400">{lane.signal}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Alerts and Events Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
          <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Clock className="text-purple-500" />
                Performance Metrics Over Time
              </h3>
              <button disabled className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                <RefreshCw size={14} /> Auto-updating
              </button>
            </div>
            {/* Dynamic Response Time Implementation */}
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-slate-800/30 p-6 rounded-2xl border border-slate-800/50">
                 <p className="text-slate-500 text-xs font-black uppercase mb-2">Avg Response Time</p>
                 <span className="text-3xl font-black text-cyan-400">{data.metrics.responseTime}</span>
                 <p className="text-[10px] text-green-500 mt-2 font-bold">↑ 12% faster than last period</p>
               </div>
               <div className="bg-slate-800/30 p-6 rounded-2xl border border-slate-800/50">
                 <p className="text-slate-500 text-xs font-black uppercase mb-2">Resolution Rate</p>
                 <span className="text-3xl font-black text-green-400">{data.metrics.resolutionRate}</span>
                 <p className="text-[10px] text-slate-500 mt-2 font-bold">Stable performance</p>
               </div>
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-8">
              <Zap className="text-red-500" />
              Recent System Events
            </h3>
            <div className="space-y-6">
              {data.events.map((event) => (
                <div key={event.id} className="relative pl-6 border-l-2 border-slate-800 group cursor-default">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-500 group-hover:scale-125 transition-transform"></div>
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-sm font-black text-white">{event.type}</p>
                    <span className="text-[10px] font-bold text-slate-500">{event.time}</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-2">{event.location}</p>
                  <span className="px-2 py-0.5 bg-slate-800 rounded text-[9px] font-black text-cyan-400 uppercase tracking-tighter">
                    {event.status}
                  </span>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 py-4 bg-slate-800 hover:bg-slate-700 rounded-2xl text-sm font-black text-slate-300 transition-all flex items-center justify-center gap-2">
              View History Log <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
