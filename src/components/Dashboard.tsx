/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Users, 
  Vote, 
  BarChart3, 
  Calendar, 
  Settings, 
  Search, 
  LogOut,
  ChevronRight,
  ChevronLeft,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Clock,
  Plus,
  Menu
} from 'lucide-react';
import { useState } from 'react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface DashboardProps {
  onExit: () => void;
}

const data = [
  { name: 'شنبه', count: 400 },
  { name: 'یکشنبه', count: 700 },
  { name: 'دوشنبه', count: 1200 },
  { name: 'سه‌شنبه', count: 900 },
  { name: 'چهارشنبه', count: 1800 },
  { name: 'پنج‌شنبه', count: 2100 },
  { name: 'جمعه', count: 500 },
];

export default function Dashboard({ onExit }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isNewElectionModalOpen, setIsNewElectionModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Mobile Drawer Backdrop */}
      <div 
        className={`fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm md:hidden transition-opacity ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />
      
      {/* Sidebar Rail */}
      <motion.aside 
        initial={false}
        animate={{ 
          width: isSidebarCollapsed ? 80 : 260,
        }}
        className={`fixed inset-y-0 right-0 z-50 md:relative bg-white border-l border-slate-200 flex flex-col transition-all shadow-sm ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}`}
      >
        <div className="p-6 flex items-center justify-between">
          {!isSidebarCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-uni-blue rounded-lg flex items-center justify-center text-white shadow-inner font-bold text-lg">
                ر
              </div>
              <div>
                <h1 className="text-sm font-bold text-slate-800 leading-tight">سامانه رأییار</h1>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">مدیریت پروژه</p>
              </div>
            </div>
          )}
          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors hidden md:block"
          >
            {isSidebarCollapsed ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 md:hidden text-slate-400"
          >
            <XCircle size={24} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5">
          <NavItem 
            icon={<BarChart3 size={20} />} 
            label="پیشخوان مدیریتی" 
            active={activeTab === 'overview'} 
            onClick={() => { setActiveTab('overview'); setIsMobileMenuOpen(false); }}
            collapsed={isSidebarCollapsed}
          />
          <NavItem 
            icon={<Users size={20} />} 
            label="مدیریت دانشجویان" 
            active={activeTab === 'students'} 
            onClick={() => { setActiveTab('students'); setIsMobileMenuOpen(false); }}
            collapsed={isSidebarCollapsed}
          />
          <NavItem 
            icon={<Vote size={20} />} 
            label="کنترل انتخابات" 
            active={activeTab === 'elections'} 
            onClick={() => { setActiveTab('elections'); setIsMobileMenuOpen(false); }}
            collapsed={isSidebarCollapsed}
          />
          <NavItem 
            icon={<Calendar size={20} />} 
            label="زمان‌بندی فازها" 
            active={activeTab === 'schedule'} 
            onClick={() => { setActiveTab('schedule'); setIsMobileMenuOpen(false); }}
            collapsed={isSidebarCollapsed}
          />
          <div className="pt-4 mt-4 border-t border-slate-100">
            <NavItem 
              icon={<Settings size={20} />} 
              label="تنظیمات سامانه" 
              active={activeTab === 'settings'} 
              onClick={() => { setActiveTab('settings'); setIsMobileMenuOpen(false); }}
              collapsed={isSidebarCollapsed}
            />
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
             onClick={onExit}
             className={`w-full flex items-center gap-3 p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all ${isSidebarCollapsed ? 'justify-center' : ''}`}
          >
            <LogOut size={20} />
            {!isSidebarCollapsed && <span className="font-bold text-sm">خروج از پنل</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 z-30">
          <div className="flex items-center gap-4">
             <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 bg-slate-50 rounded-lg md:hidden text-slate-600"
             >
                <Menu size={20} />
             </button>
             <div className="flex items-center gap-4 relative max-w-md w-full hidden sm:flex">
                <Search size={16} className="absolute right-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="جستجوی سریع..." 
                  className="w-full pr-11 pl-4 py-2 bg-slate-50 border border-slate-100 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all text-sm outline-none font-medium"
                />
             </div>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            <div className="flex flex-col items-end hidden lg:flex text-right">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">پیشرفت کل پروژه</span>
              <div className="w-32 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                <div className="w-[35%] h-full bg-blue-600 rounded-full"></div>
              </div>
            </div>
            <div className="w-px h-8 bg-slate-200 mx-2 hidden md:block"></div>
            <div className="flex items-center gap-3">
               <div className="text-left md:text-right hidden sm:block">
                  <p className="text-xs font-bold text-slate-800">دکتر رضا علوی</p>
                  <p className="text-[10px] text-slate-500 font-bold">مدیر ارشد IT</p>
               </div>
               <div className="w-9 h-9 bg-slate-200 border-2 border-white shadow-sm rounded-full flex items-center justify-center text-slate-600 font-bold text-xs uppercase">
                 RA
               </div>
            </div>
          </div>
        </header>

        {/* Content View */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
           <div className="max-w-7xl mx-auto space-y-8">
              {activeTab === 'overview' && (
                <>
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-right">
                    <div className="w-full md:w-auto">
                      <h2 className="text-2xl font-black text-slate-800 tracking-tight">پیشخوان عملیاتی</h2>
                      <p className="text-sm text-slate-500 font-medium mt-1">تجزیه و تحلیل زنده مشارکت و کنترل فازهای پروژه</p>
                    </div>
                    <div className="flex gap-3 w-full md:w-auto">
                        <button className="flex-1 md:flex-none bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-slate-50 shadow-sm transition-all flex items-center justify-center gap-2">
                          <BarChart3 size={18} />
                          دریافت گزارش
                        </button>
                        <button 
                          onClick={() => setIsNewElectionModalOpen(true)}
                          className="flex-1 md:flex-none bg-uni-blue text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-uni-blue-dark shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95"
                        >
                          <Plus size={18} />
                          افزودن انتخابات
                        </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard title="کل آراء مأخوذه" value="۱۲,۴۵۰" change="+۱۲٪" icon={<Vote size={20} />} color="bg-blue-50 text-blue-600" />
                    <StatCard title="دانشجویان تایید شده" value="۸,۲۰۰" change="+۵٪" icon={<CheckCircle2 size={20} />} color="bg-green-50 text-green-600" />
                    <StatCard title="انتخابات جاری" value="۳ مورد" change="بدون تغییر" icon={<Clock size={20} />} color="bg-orange-50 text-orange-600" />
                    <StatCard title="نرخ مشارکت کل" value="۶۸.۴٪" change="+۲.۱٪" icon={<BarChart3 size={20} />} color="bg-slate-50 text-slate-600" />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl shadow-sm p-6 overflow-hidden">
                        <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-50">
                          <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
                            توزیع زمانی آراء (هفته اخیر)
                          </h3>
                        </div>
                        <div className="h-[320px] w-full">
                          <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 600}} dy={15} />
                                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 600}} />
                                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', textAlign: 'right', fontSize: '12px' }} />
                                <Area type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={2.5} fillOpacity={1} fill="url(#colorCount)" />
                              </AreaChart>
                          </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="lg:col-span-4 flex flex-col gap-6 text-right">
                        <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">آخرین وقایع سامانه</h2>
                        <div className="space-y-3">
                          <SimpleActivityItem text="نتایج نهایی دانشکده فنی تایید گردید" time="هم‌اکنون" status="success" />
                          <SimpleActivityItem text="بروزرسانی لیست کاندیداها" time="۱۴ دقیقه پیش" status="neutral" />
                          <SimpleActivityItem text="خطای امنیتی در ورود از IP ناشناس" time="۲ ساعت پیش" status="warning" />
                        </div>
                        <div className="mt-auto bg-slate-900 rounded-xl p-5 text-white shadow-lg relative overflow-hidden group">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/20 blur-2xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
                          <p className="text-[10px] text-slate-400 font-bold uppercase mb-2 tracking-widest leading-none">پشتیبانی پلتفرم</p>
                          <h4 className="font-bold text-sm mb-4">نیاز به راهنمایی دارید؟</h4>
                          <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-xs font-bold transition-all shadow-inner">مشاهده مستندات</button>
                        </div>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'students' && <StudentsView />}
              {activeTab === 'elections' && <ElectionsView onAdd={() => setIsNewElectionModalOpen(true)} />}
              {activeTab === 'schedule' && <ScheduleView />}
              {activeTab === 'settings' && <SettingsView />}
           </div>
        </div>

        {/* Footer Status Bar */}
        <footer className="h-10 bg-slate-900 text-slate-400 px-8 flex items-center justify-between text-[11px] font-medium shrink-0">
          <div className="flex gap-6 items-center">
            <span className="flex items-center gap-1.5 hidden sm:flex">
              زمان تخمینی اتمام: <span className="text-white font-bold tracking-tight">۳۰ روز کاری</span>
            </span>
            <div className="w-px h-3 bg-slate-700 hidden sm:block" />
            <span className="flex items-center gap-1.5">
              بودجه: <span className="text-white font-bold tracking-tight">۴۵٪ مصرف شده</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="tracking-wide hidden md:inline">وضعیت اتصال: پایدار</span>
            </div>
            <div className="w-px h-3 bg-slate-700" />
            <span className="text-slate-500">v1.2.4</span>
          </div>
        </footer>

        {/* Modal Entry */}
        {isNewElectionModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm shadow-xl">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
             >
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                  <h3 className="font-bold text-lg text-slate-800">تعریف انتخابات جدید</h3>
                  <button onClick={() => setIsNewElectionModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-lg text-slate-400">
                    <XCircle size={24} />
                  </button>
                </div>
                <div className="p-8 space-y-6">
                   <div className="space-y-2 text-right">
                      <label className="text-sm font-bold text-slate-600 block text-right font-sans">عنوان انتخابات</label>
                      <input type="text" placeholder="مثلا: شورای صنفی دانشکده هنر" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all text-sm font-medium text-right font-sans" />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2 text-right">
                        <label className="text-sm font-bold text-slate-600 block text-right font-sans">تاریخ شروع</label>
                        <input type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all text-sm font-medium font-sans" />
                      </div>
                      <div className="space-y-2 text-right">
                        <label className="text-sm font-bold text-slate-600 block text-right font-sans">تاریخ پایان</label>
                        <input type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all text-sm font-medium font-sans" />
                      </div>
                   </div>
                   <div className="flex gap-3 pt-4">
                      <button className="flex-1 py-3 bg-uni-blue text-white font-bold rounded-xl hover:bg-uni-blue-dark transition-all shadow-sm font-sans">ثبت و ایجاد</button>
                      <button onClick={() => setIsNewElectionModalOpen(false)} className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all font-sans">انصراف</button>
                   </div>
                </div>
             </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, collapsed }: { icon: any, label: string, active: boolean, onClick: () => void, collapsed: boolean }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all group ${
        active 
        ? 'bg-blue-50 text-blue-700' 
        : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
      } ${collapsed ? 'justify-center px-0' : ''}`}
    >
      <div className={`transition-all ${active ? 'text-blue-700' : 'text-slate-400 group-hover:text-slate-500'}`}>
        {icon}
      </div>
      {!collapsed && <span className="font-bold text-xs tracking-tight">{label}</span>}
      {active && !collapsed && <div className="mr-auto w-1.5 h-1.5 bg-blue-600 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.4)]" />}
    </button>
  );
}

function StatCard({ title, value, change, icon, color }: { title: string, value: string, change: string, icon: any, color: string }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all group text-right">
       <div className="flex justify-between items-start mb-4">
          <div className={`${color} p-2.5 rounded-lg shadow-sm group-hover:scale-110 transition-transform`}>
             {icon}
          </div>
          <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
            change.includes('+') ? 'bg-green-50 text-green-600' : change.includes('تغییر') ? 'bg-slate-50 text-slate-400' : 'bg-red-50 text-red-600'
          }`}>
            {change}
          </span>
       </div>
       <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{title}</p>
          <p className="text-xl font-black text-slate-800 mt-1">{value}</p>
       </div>
    </div>
  );
}

function SimpleActivityItem({ text, time, status }: { text: string, time: string, status: 'success' | 'warning' | 'neutral' }) {
  const colors: any = {
    success: 'bg-green-500',
    warning: 'bg-orange-500',
    neutral: 'bg-blue-500'
  };

  return (
    <div className="bg-white border border-slate-100 p-3 rounded-lg flex items-center gap-4 transition-all hover:border-slate-200 shadow-sm">
       <div className={`w-1.5 h-8 ${colors[status]} rounded-full shrink-0`} />
       <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-slate-700 truncate">{text}</p>
          <p className="text-[10px] text-slate-400 font-medium">{time}</p>
       </div>
    </div>
  );
}

function StudentRowNew({ name, id, dept, status }: { name: string, id: string, dept: string, status: string }) {
  const statusConfig: any = {
    active: { label: 'تایید شده', class: 'bg-green-50 text-green-600 border-green-100' },
    pending: { label: 'در انتظار', class: 'bg-blue-50 text-blue-600 border-blue-100' },
    rejected: { label: 'رد شده', class: 'bg-red-50 text-red-600 border-red-100' },
  };

  const currentStatus = statusConfig[status] || statusConfig.pending;

  return (
    <tr className="hover:bg-slate-50/50 transition-colors group">
       <td className="px-6 py-4">
          <div className="flex items-center gap-3 justify-end">
             <span className="text-xs font-bold text-slate-700">{name}</span>
             <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500 italic">
                {name[0]}
             </div>
          </div>
       </td>
       <td className="px-6 py-4">
         <span className="font-mono text-[11px] text-slate-400 font-bold bg-slate-50 px-2 py-0.5 rounded italic">{id}</span>
       </td>
       <td className="px-6 py-4">
         <span className="text-xs text-slate-500 font-medium">{dept}</span>
       </td>
       <td className="px-6 py-4">
          <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${currentStatus.class} uppercase tracking-wide`}>
            {currentStatus.label}
          </span>
       </td>
       <td className="px-6 py-4 text-left">
          <button className="text-slate-300 hover:text-slate-600 transition-colors">
             <MoreVertical size={14} />
          </button>
       </td>
    </tr>
  );
}

function StudentsView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-right">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-black text-slate-800 tracking-tight">مدیریت دانشجویان</h2>
        <div className="flex gap-2 w-full sm:w-auto">
           <button className="flex-1 sm:flex-none bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2">
              <Plus size={16} />
              افزودن تکی
           </button>
           <button className="flex-1 sm:flex-none bg-uni-blue text-white px-4 py-2 rounded-lg text-sm font-bold">بارگذاری گروهی</button>
        </div>
      </div>
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-right">
               <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold border-b border-slate-100">
                  <tr>
                     <th className="px-6 py-4 text-right">نام و نام خانوادگی</th>
                     <th className="px-6 py-4 text-right">شماره دانشجویی</th>
                     <th className="px-6 py-4 text-right">واحد مربوطه</th>
                     <th className="px-6 py-4 text-right">وضعیت پرونده</th>
                     <th className="px-6 py-4"></th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                  <StudentRowNew name="امیرمحمد رضوانی" id="۹۸۲۱۰۳۴" dept="مهندسی صنایع" status="active" />
                  <StudentRowNew name="مریم هاشمی" id="۹۹۱۰۴۵۶" dept="مدیریت" status="pending" />
                  <StudentRowNew name="پویا ناصری" id="۹۷۲۱۳۲۰" dept="برق و الکترونیک" status="active" />
                  <StudentRowNew name="زهرا نیک‌نام" id="۰۰۱۰۹۱۲" dept="علوم ریاضی" status="rejected" />
                  <StudentRowNew name="نیما شاهرخی" id="۹۸۲۲۸۴۵" dept="شیمی" status="active" />
                  <StudentRowNew name="سارا علیزاده" id="۹۹۱۲۳۴۵" dept="معماری" status="pending" />
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
}

function ElectionsView({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-right">
       <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-slate-800 tracking-tight">کنترل فعال انتخابات</h2>
        <button onClick={onAdd} className="bg-uni-blue text-white px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2">
            <Plus size={18} />
            تعریف جدید
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         <ElectionCard title="شورای صنفی دانشکده مهندسی" status="active" votes={1240} progress="۷۵٪" color="border-green-500" />
         <ElectionCard title="انجمن علمی کامپیوتر" status="pending" votes={0} progress="۰٪" color="border-blue-500" />
         <ElectionCard title="نماینده رفاهی کارکنان" status="active" votes={450} progress="۳۰٪" color="border-green-500" />
         <ElectionCard title="انتخابات کانون تئاتر" status="closed" votes={890} progress="۱۰۰٪" color="border-slate-300" />
      </div>
    </div>
  );
}

function ScheduleView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-right">
      <h2 className="text-2xl font-black text-slate-800 tracking-tight">زمان‌بندی فازها</h2>
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-slate-400">
         <Calendar size={64} className="mx-auto mb-4 opacity-20" />
         <p className="font-bold text-lg text-slate-600">تقویم عملیاتی در حال بروزرسانی است</p>
         <p className="text-sm mt-1">تمامی رویدادها بر اساس تقویم آموزشی تنظیم شده‌اند.</p>
         <button className="mt-8 px-6 py-2 bg-slate-50 border border-slate-200 text-slate-600 rounded-lg text-sm font-bold">مشاهده تقویم خام</button>
      </div>
    </div>
  );
}

function SettingsView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-right">
      <h2 className="text-2xl font-black text-slate-800 tracking-tight">تنظیمات سامانه</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <h3 className="font-bold text-slate-700">پیکربندی عمومی</h3>
            <div className="space-y-4">
               <div className="flex justify-between items-center p-3.5 bg-slate-50/50 border border-slate-100 rounded-lg">
                  <span className="text-sm font-bold text-slate-600">زبان پیش‌فرض سامانه</span>
                  <span className="text-xs text-blue-600 font-bold bg-blue-50 px-2 py-1 rounded">فارسی (RRT)</span>
               </div>
               <div className="flex justify-between items-center p-3.5 bg-slate-50/50 border border-slate-100 rounded-lg">
                  <span className="text-sm font-bold text-slate-600">احراز هویت دو مرحله‌ای</span>
                  <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer shadow-inner">
                     <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full translate-x-5 shadow-sm transition-transform" />
                  </div>
               </div>
            </div>
         </div>
         <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <h3 className="font-bold text-slate-700">دسترسی‌های امنیتی</h3>
            <div className="space-y-4">
               <div className="flex justify-between items-center p-3.5 bg-slate-50/50 border border-slate-100 rounded-lg">
                  <span className="text-sm font-bold text-slate-600">بازه انقضای نشست (Session)</span>
                  <span className="text-xs text-slate-400 font-bold">۳۰ دقیقه</span>
               </div>
               <div className="flex justify-between items-center p-3.5 bg-slate-50/50 border border-slate-100 rounded-lg">
                  <span className="text-sm font-bold text-slate-600">گزارش‌گیری خودکار روزانه</span>
                  <div className="w-10 h-5 bg-slate-200 rounded-full relative cursor-pointer shadow-inner">
                     <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform" />
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function ElectionCard({ title, status, votes, progress, color }: { title: string, status: string, votes: number, progress: string, color: string }) {
  const statusLabel = status === 'active' ? 'در حال برگزاری' : status === 'pending' ? 'در انتظار شروع' : 'پایان یافته';
  const statusColor = status === 'active' ? 'text-green-600 bg-green-50' : status === 'pending' ? 'text-blue-600 bg-blue-50' : 'text-slate-500 bg-slate-50';

  return (
    <div className={`bg-white border-t-4 ${color} rounded-xl shadow-sm p-6 space-y-4 transition-all hover:translate-y-[-2px] hover:shadow-md text-right`}>
       <div className="flex justify-between items-start">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${statusColor}`}>{statusLabel}</span>
          <button className="text-slate-300 hover:text-slate-500"><MoreVertical size={16} /></button>
       </div>
       <h4 className="font-bold text-slate-800 leading-tight">{title}</h4>
       <div className="pt-4 space-y-2">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-slate-400 uppercase tracking-wide">میزان مشارکت: {progress}</span>
            <span className="text-slate-700">{votes} رأی</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
             <div className="h-full bg-blue-600" style={{ width: progress.replace('٪', '%') }} />
          </div>
       </div>
       <div className="pt-4 flex gap-2">
          <button className="flex-1 py-2 bg-slate-50 text-[10px] font-bold rounded-lg hover:bg-slate-100">گزارش تفصیلی</button>
          <button className={`flex-1 py-2 text-[10px] font-bold rounded-lg ${status === 'active' ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}>
            {status === 'active' ? 'توقف فوری' : 'شروع عملیات'}
          </button>
       </div>
    </div>
  );
}
