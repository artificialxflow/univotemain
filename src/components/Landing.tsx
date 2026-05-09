/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Vote, 
  ShieldCheck, 
  Users, 
  BarChart3, 
  ArrowLeft, 
  ChevronDown,
  Menu,
  X,
  UserCircle2,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { useState } from 'react';

interface LandingProps {
  onEnterSystem: () => void;
}

export default function Landing({ onEnterSystem }: LandingProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-9 h-9 bg-uni-blue rounded-lg flex items-center justify-center text-white transition-transform group-hover:rotate-6 shadow-sm font-bold text-lg">
                ر
              </div>
              <span className="text-xl font-black text-slate-800 tracking-tight">رأییار</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-500">
              <a href="#" className="hover:text-uni-blue transition-colors">صفحه اصلی</a>
              <a href="#" className="hover:text-uni-blue transition-colors">خدمات</a>
              <a href="#" className="hover:text-uni-blue transition-colors">راهنمای سامانه</a>
              <a href="#" className="hover:text-uni-blue transition-colors">تماس</a>
              <div className="w-px h-6 bg-slate-200 mx-1"></div>
              <button 
                onClick={onEnterSystem}
                className="bg-uni-blue text-white px-5 py-2 rounded-lg hover:bg-uni-blue-dark transition-all shadow-sm flex items-center gap-2 group active:scale-95"
              >
                ورود به پنل
                <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-slate-500 hover:text-uni-blue bg-slate-50 rounded-lg"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <motion.div 
          initial={false}
          animate={isMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
          className="md:hidden overflow-hidden bg-white border-b border-slate-100"
        >
          <div className="px-4 pt-2 pb-6 space-y-1">
            <a href="#" className="block px-3 py-4 text-sm font-bold text-slate-800 border-b border-slate-50">صفحه اصلی</a>
            <a href="#" className="block px-3 py-4 text-sm font-bold text-slate-500 border-b border-slate-50">خدمات</a>
            <a href="#" className="block px-3 py-4 text-sm font-bold text-slate-500 border-b border-slate-50">راهنما</a>
            <button 
              onClick={onEnterSystem}
              className="mt-6 w-full bg-uni-blue text-white px-6 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md active:scale-[0.98]"
            >
              ورود به سامانه هوشمند
              <ArrowLeft size={18} />
            </button>
          </div>
        </motion.div>
      </nav>


      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-blue-50 blur-3xl rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight">
                آینده انتخابات دانشگاهی <br />
                در دستان <span className="text-uni-blue">شماست</span>
              </h1>
              <p className="mt-6 text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
                سامانه هوشمند UniVote، پلتفرمی امن، شفاف و سریع برای برگزاری تمامی انتخابات دانشجویی، انجمن‌های علمی و شوراهای صنفی.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button 
                onClick={onEnterSystem}
                className="w-full sm:w-auto bg-uni-blue text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-uni-blue-dark transition-all shadow-md active:scale-95 flex items-center justify-center gap-3"
              >
                شروع رأی‌گیری
                <Vote size={24} />
              </button>
              <button className="w-full sm:w-auto bg-white text-slate-600 border border-slate-200 px-8 py-4 rounded-xl text-lg font-bold hover:border-uni-blue hover:text-uni-blue transition-all flex items-center justify-center gap-2">
                مشاهده امکانات
                <ChevronDown size={24} />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative mt-16 max-w-5xl mx-auto"
            >
              <div className="aspect-video bg-white rounded-3xl border border-slate-200 shadow-xl p-3 overflow-hidden">
                <div className="w-full h-full bg-slate-50 rounded-2xl overflow-hidden flex items-center justify-center border border-dashed border-slate-200 relative">
                   <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-emerald-50 opacity-50" />
                   <div className="flex flex-col items-center gap-4 text-gray-400 z-10">
                      <BarChart3 size={64} className="animate-bounce" />
                      <p className="font-medium text-lg">بخش نمایشی داشبورد در حال بارگذاری...</p>
                   </div>
                   {/* Simplified UI elements to simulate dashboard */}
                   <div className="absolute top-10 right-10 w-48 h-32 bg-white rounded-2xl shadow-lg border border-gray-100 p-4 animate-pulse">
                      <div className="w-10 h-10 rounded-full bg-blue-100 mb-2" />
                      <div className="w-full h-3 bg-gray-100 rounded-full mb-1" />
                      <div className="w-2/3 h-3 bg-gray-100 rounded-full" />
                   </div>
                   <div className="absolute bottom-10 left-10 w-56 h-40 bg-white rounded-2xl shadow-lg border border-gray-100 p-6 animate-pulse">
                      <div className="flex justify-between mb-4">
                        <div className="w-12 h-4 bg-emerald-100 rounded-full" />
                        <div className="w-4 h-4 bg-gray-100 rounded-full" />
                      </div>
                      <div className="space-y-3">
                        <div className="w-full h-2 bg-gray-100 rounded-full" />
                        <div className="w-full h-2 bg-gray-100 rounded-full" />
                        <div className="w-full h-2 bg-gray-100 rounded-full" />
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">چرا UniVote را انتخاب کنیم؟</h2>
            <p className="text-gray-500 text-lg">امکاناتی فراتر از یک سامانه رأی‌گیری معمولی</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<ShieldCheck size={40} className="text-uni-blue" />}
              title="امنیت و شفافیت"
              description="استفاده از الگوریتم‌های رمزنگاری پیشرفته برای اطمینان از صحت و ناشناس ماندن آراء دانشجویان."
              color="bg-blue-50"
            />
            <FeatureCard 
              icon={<BarChart3 size={40} className="text-uni-success" />}
              title="گزارش‌دهی لحظه‌ای"
              description="مشاهده آمار مشارکت و نتایج نهایی به صورت خودکار و در کوتاه‌ترین زمان ممکن."
              color="bg-emerald-50"
            />
            <FeatureCard 
              icon={<Users size={40} className="text-uni-warning" />}
              title="مدیریت آسان"
              description="پنل مدیریتی حرفه‌ای برای تعریف کاندیداها، بازه‌های زمانی و مدیریت لیست دانشجویان."
              color="bg-amber-50"
            />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-uni-bg relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
           <div className="bg-uni-blue rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 blur-3xl -translate-y-1/2 translate-x-1/2 rounded-full" />
              
              <div className="relative z-10">
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-5xl font-black mb-4">مراحل برگزاری انتخابات</h2>
                  <p className="text-blue-100 text-lg">از ثبت‌نام تا اعلام نتایج در ۵ گام ساده</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
                  <StepItem number="۱" title="ایجاد پنل" desc="تعریف بازه زمانی و نوع انتخابات" />
                  <StepItem number="۲" title="تأیید هویت" desc="بارگذاری لیست دانشجویان واجد شرایط" />
                  <StepItem number="۳" title="ثبت کاندیدا" desc="ارائه رزومه و تایید صلاحیت" />
                  <StepItem number="۴" title="رأی‌گیری" desc="برگزاری امن و آنلاین انتخابات" />
                  <StepItem number="۵" title="نتایج" desc="اعلام خودکار و گزارش نهایی" />
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* Candidates Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="text-right">
              <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">کاندیداهای این دوره</h2>
              <p className="text-gray-500 text-lg">آخرین لیست کاندیداهای شورای صنفی دانشکده مهندسی</p>
            </div>
            <button className="text-uni-blue font-bold flex items-center gap-2 hover:gap-4 transition-all">
              مشاهده تمامی کاندیداها
              <ArrowLeft size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <CandidateCard name="علی نادری" major="مهندسی کامپیوتر" image="AN" />
            <CandidateCard name="سارا کریمی" major="مهندسی برق" image="SK" />
            <CandidateCard name="محمد زمانی" major="مهندسی عمران" image="MZ" />
            <CandidateCard name="فاطمه علوی" major="مهندسی صنایع" image="FA" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 pt-20 pb-10 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-uni-blue rounded-xl flex items-center justify-center text-white">
                  <Vote size={24} />
                </div>
                <span className="text-2xl font-bold tracking-tight">رأییار</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                سامانه UniVote بخشی از پروژه‌های تحول دیجیتال دانشگاهی است که با هدف ارتقای مشارکت دانشجویی طراحی شده است.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">لینک‌های سریع</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">درباره ما</a></li>
                <li><a href="#" className="hover:text-white transition-colors">قوانین و مقررات</a></li>
                <li><a href="#" className="hover:text-white transition-colors">سوالات متداول</a></li>
                <li><a href="#" className="hover:text-white transition-colors">تماس</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">خدمات</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">انتخابات انجمن علمی</a></li>
                <li><a href="#" className="hover:text-white transition-colors">شورای صنفی</a></li>
                <li><a href="#" className="hover:text-white transition-colors">نظرسنجی اساتید</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">خبرنامه</h4>
              <p className="text-gray-400 mb-4 text-sm">از آخرین رویدادها و اخبار انتخابات باخبر شوید.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="ایمیل شما..." 
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 w-full focus:outline-none focus:border-uni-blue transition-colors"
                />
                <button className="bg-uni-blue px-4 py-2 rounded-xl">ثبت</button>
              </div>
            </div>
          </div>

          <div className="pt-10 border-top border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-sm">© ۲۰۲۶ UniVote. تمامی حقوق محفوظ است.</p>
            <div className="flex gap-8 text-gray-500 text-sm">
                <a href="#">تلگرام</a>
                <a href="#">اینستاگرام</a>
                <a href="#">لینکدین</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, color }: { icon: any, title: string, description: string, color: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`bg-white p-8 rounded-2xl border border-slate-200 transition-all hover:shadow-md group`}
    >
      <div className={`w-14 h-14 ${color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-slate-800">{title}</h3>
      <p className="text-slate-500 leading-relaxed text-sm">{description}</p>
    </motion.div>
  );
}

function StepItem({ number, title, desc }: { number: string, title: string, desc: string }) {
  return (
    <div className="flex flex-col items-center text-center group cursor-default">
      <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-2xl font-black mb-6 group-hover:bg-white group-hover:text-uni-blue transition-all">
        {number}
      </div>
      <h4 className="text-xl font-bold mb-2">{title}</h4>
      <p className="text-blue-100 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function CandidateCard({ name, major, image }: { name: string, major: string, image: string }) {
  return (
    <div className="bg-white p-6 rounded-[2rem] border border-gray-100 soft-shadow hover:shadow-2xl transition-all group">
      <div className="w-full aspect-square bg-slate-100 rounded-2xl mb-6 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-gray-300">
           <UserCircle2 size={80} strokeWidth={1} />
        </div>
        <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-uni-blue">
          کاندیدا
        </div>
      </div>
      <div className="text-center">
        <h4 className="text-xl font-bold mb-1 text-gray-900 group-hover:text-uni-blue transition-colors">{name}</h4>
        <p className="text-gray-500 text-sm mb-6">{major}</p>
        <button className="w-full bg-slate-50 text-gray-600 py-3 rounded-xl text-sm font-bold hover:bg-uni-blue hover:text-white transition-all flex items-center justify-center gap-2">
          مشاهده رزومه
          <Calendar size={16} />
        </button>
      </div>
    </div>
  );
}
