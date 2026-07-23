import React from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { BarChart3, TrendingUp, PieChart as PieIcon, ShieldCheck } from 'lucide-react';

const DAILY_TREND_DATA = [
  { time: '09:00', calls: 14, aiScore: 8.2, revenue: 12 },
  { time: '11:00', calls: 32, aiScore: 8.8, revenue: 28 },
  { time: '13:00', calls: 24, aiScore: 7.9, revenue: 18 },
  { time: '15:00', calls: 45, aiScore: 9.1, revenue: 42 },
  { time: '17:00', calls: 38, aiScore: 8.5, revenue: 35 },
  { time: '19:00', calls: 18, aiScore: 8.0, revenue: 15 },
];

const CRITERIA_SCORE_DATA = [
  { mezon: 'Salomlashish', score: 92, fill: '#6366f1' },
  { mezon: 'Og\'riqli Nuqtalar', score: 85, fill: '#8b5cf6' },
  { mezon: 'E\'tirozlar', score: 78, fill: '#ec4899' },
  { mezon: 'Emotsiya/Tempi', score: 90, fill: '#14b8a6' },
  { mezon: 'Yopish/Bitim', score: 82, fill: '#f59e0b' },
];

const LEAD_STATUS_PIE = [
  { name: 'Sotildi (Closed Won)', value: 45, color: '#10b981' },
  { name: 'O\'ylamoqda (Thinking)', value: 30, color: '#f59e0b' },
  { name: 'Yangi (New Leads)', value: 15, color: '#3b82f6' },
  { name: 'Rad etdi (Rejected)', value: 10, color: '#ef4444' },
];

export const AnalyticsCharts = () => {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-indigo-400" />
          <div>
            <h2 className="text-base font-bold text-slate-100">Analitika va Tahlil Paneli</h2>
            <p className="text-xs text-slate-400">Qo'ng'iroqlar dinamikasi, AI baholash mezonlari va sotuv voronkasi</p>
          </div>
        </div>
      </div>

      {/* Grid of Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Daily Call Volume vs AI Score Trend */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Kunlik Qo'ng'iroqlar va AI Sifat Trendi</span>
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">Soatlar bo'yicha</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DAILY_TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="callsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="aiGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="calls" name="Qo'ng'iroqlar" stroke="#10b981" fillOpacity={1} fill="url(#callsGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="aiScore" name="AI Score (x10)" stroke="#8b5cf6" fillOpacity={1} fill="url(#aiGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: 5 AI Criteria Performance */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <span>5 ta AI Scorecard Mezonlari Natijasi (%)</span>
            </h3>
            <span className="text-[11px] text-slate-400">Jamoaviy o'rtacha</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CRITERIA_SCORE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="mezon" stroke="#64748b" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="#64748b" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
                <Bar dataKey="score" name="Bajarilish %" radius={[8, 8, 0, 0]}>
                  {CRITERIA_SCORE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Lead Pipeline Funnel Pie Chart */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
              <PieIcon className="w-4 h-4 text-sky-400" />
              <span>Lidlar Holati Taqsimoti (Sales Pipeline Status)</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={LEAD_STATUS_PIE}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {LEAD_STATUS_PIE.map((entry, index) => (
                      <Cell key={`pie-cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3">
              {LEAD_STATUS_PIE.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="font-medium text-slate-200">{item.name}</span>
                  </div>
                  <span className="font-extrabold text-slate-100">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
