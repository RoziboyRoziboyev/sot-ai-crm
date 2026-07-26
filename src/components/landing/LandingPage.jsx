import React from 'react';
import { 
  Sparkles, 
  Bot, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  PhoneCall, 
  CheckCircle2, 
  Play, 
  BarChart3, 
  Users, 
  ArrowRight,
  ChevronRight,
  Flame,
  Award,
  Layers,
  Check
} from 'lucide-react';

export const LandingPage = ({ onOpenLogin }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white">
      
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 text-center py-2 px-4 text-xs font-semibold border-b border-indigo-500/20 flex items-center justify-center space-x-2">
        <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase border border-indigo-500/30">
          SOT AI Platformasi
        </span>
        <span className="text-slate-300">Sotuv suhbatlarini 100% AI orqali tahlil qilish va konversiyani 35% ga oshirish tizimi</span>
        <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
      </div>

      {/* Main Header / Navigation */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between border-b border-slate-900">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-500/30">
            sot
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="text-2xl font-black tracking-tight text-white">sot</span>
            <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">ai</span>
            <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[10px] font-mono font-bold">PRO</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-8 text-xs font-bold text-slate-300">
          <a href="#features" className="hover:text-indigo-400 transition-colors">Imkoniyatlar</a>
          <a href="#demo" className="hover:text-indigo-400 transition-colors">AI Demo Tahlil</a>
          <a href="#pricing" className="hover:text-indigo-400 transition-colors">Tariflar</a>
          <a href="#roles" className="hover:text-indigo-400 transition-colors">CEO va ROP Tizimi</a>
        </nav>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => onOpenLogin('login')}
            className="hidden sm:inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-slate-800 transition-all cursor-pointer"
          >
            <span>Kabinetga Kirish</span>
          </button>

          <button
            onClick={() => onOpenLogin('signup')}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white text-xs font-extrabold shadow-lg shadow-indigo-600/30 transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Ro'yxatdan O'tish</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 text-center space-y-8">
        
        {/* Glow background effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/15 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-purple-600/10 blur-3xl rounded-full pointer-events-none" />

        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-900 border border-indigo-500/30 text-indigo-300 text-xs font-bold shadow-xl">
          <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
          <span>O'zbekistondagi №1 Sotuv Suhbatlari AI Analitikasi Platformasi</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-slate-100 tracking-tight leading-tight max-w-4xl mx-auto">
          Sotuvchilaringiz Suhbatlarini <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">100% Sun'iy Intelekt</span> Bilan Nazorat Qiling
        </h1>

        <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
          SOT AI har bir qo'ng'iroqni avtomatik eshitadi, o'zbek tili va skript bo'yicha baholaydi, taqiqlangan so'zlarni tutadi hamda sotuvlar konversiyasini oshirish uchun CEO va ROP-ga aniq takliflar beradi.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={() => onOpenLogin('signup')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-600/40 flex items-center justify-center space-x-3 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Tizimni Bepul Sinab Ko'rish</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="#demo"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-850 text-slate-200 font-extrabold text-sm border border-slate-800 flex items-center justify-center space-x-3 transition-all"
          >
            <Play className="w-4 h-4 text-indigo-400 fill-indigo-400" />
            <span>AI Demo Suhbatni Ko'rish</span>
          </a>
        </div>

        {/* Key Metric Highlights */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto pt-12">
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-center">
            <p className="text-2xl font-black text-indigo-400">100%</p>
            <p className="text-xs text-slate-400 font-semibold mt-1">Suhbatlar Avto-Analizi</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-center">
            <p className="text-2xl font-black text-emerald-400">+35%</p>
            <p className="text-xs text-slate-400 font-semibold mt-1">Sotuv Konversiyasi</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-center">
            <p className="text-2xl font-black text-purple-400">5 soniya</p>
            <p className="text-xs text-slate-400 font-semibold mt-1">AI Transkripsiya Tezligi</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-center">
            <p className="text-2xl font-black text-amber-400">0%</p>
            <p className="text-xs text-slate-400 font-semibold mt-1">Insoniy Xatolik Ehtimoli</p>
          </div>
        </div>

      </section>

      {/* Interactive AI Demo Preview Section */}
      <section id="demo" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-indigo-500/30 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-100">SOT AI Suhbat Analizatori (Live Scorecard Demo)</h3>
                <p className="text-xs text-slate-400">SOT AI sotuv standarti va skripti bo'yicha real-time baholash</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold self-start sm:self-auto">
              Status: AI Model Active (O'zbek tili)
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Live Audio Transcript Preview */}
            <div className="lg:col-span-2 space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 pb-2 border-b border-slate-800">
                <span>Audio Transkripsiyasi (Diarizatsiya)</span>
                <span>01:45 min</span>
              </div>
              <div className="space-y-2.5 text-xs font-medium max-h-60 overflow-y-auto pr-1">
                <div className="p-2.5 rounded-xl bg-indigo-950/40 border border-indigo-500/20">
                  <span className="font-bold text-indigo-400">Agent (Sotuvchi):</span> Assalomu alaykum! SOT AI platformasidan qo'ng'iroq qilyapman. Kompaniya sotuvlarini oshirish haqida ma'lumot olmoqchi edingiz.
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
                  <span className="font-bold text-purple-400">Mijoz (Otabek):</span> Vaalaykum assalom. Ha, sotuvchilarimiz audiolarni eshitishga ROP-imizning vaqti yetmayapti. Tizim narxi qancha?
                </div>
                <div className="p-2.5 rounded-xl bg-indigo-950/40 border border-indigo-500/20">
                  <span className="font-bold text-indigo-400">Agent (Sotuvchi):</span> Tushunarli. Bizning AI har bir muloqotni avtomatik eshitib, 5 dan past ball olgan suhbatlar haqida ROP-ga Telegram xabar beradi. Bugun demo o'tkazib beraymi?
                </div>
              </div>
            </div>

            {/* AI Scorecard Card */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-300">AI Umumiym Bahosi:</span>
                <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-400 text-base font-black border border-emerald-500/30">
                  8.8 / 10
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <div className="flex justify-between text-slate-400 font-semibold mb-1">
                    <span>Skript Mosligi:</span>
                    <span className="text-emerald-400">92%</span>
                  </div>
                  <div className="w-full bg-slate-900 rounded-full h-1.5">
                    <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '92%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 font-semibold mb-1">
                    <span>Ehtiyoj Aniqlash:</span>
                    <span className="text-emerald-400">88%</span>
                  </div>
                  <div className="w-full bg-slate-900 rounded-full h-1.5">
                    <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '88%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 font-semibold mb-1">
                    <span>Bitimni Yopish (Closing):</span>
                    <span className="text-amber-400">75%</span>
                  </div>
                  <div className="w-full bg-slate-900 rounded-full h-1.5">
                    <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '75%' }} />
                  </div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-300">
                <span className="font-bold text-indigo-400">AI Xulosasi:</span> Sotuvchi skript bo'yicha ehtiyojni to'liq aniqladi va demoga kelishdi.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roles Feature Breakdown */}
      <section id="roles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-black text-slate-100">Barcha Rollar Uchun Alohida Boshqaruv</h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            CEO, ROP va Sotuvchi operatorlarining har biri uchun maxsus moslashtirilgan interfeys
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* CEO Card */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-100">CEO Dashboard</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Barcha sotuvlar daromadi, oylik konversiya dinamikasi hamda kompaniyaning umumiy AI salomatlik ballini bir qarashda nazorat qiling.
            </p>
            <ul className="space-y-2 text-xs text-slate-300 font-semibold pt-2">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Moliyaviy daromad va ROI analitikasi</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Top va past ko'rsatkichli sotuvchilar</span>
              </li>
            </ul>
          </div>

          {/* ROP Card */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-purple-500/50 transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-100">ROP Dashboard</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Skript rioyasini nazorat qiling, taqiqlangan so'zlarni aniqlang hamda sifat nazorati bo'yicha operatorlarga bevosita coaching bering.
            </p>
            <ul className="space-y-2 text-xs text-slate-300 font-semibold pt-2">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Skript & Taqiqlangan so'zlar konstruktori</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Sifatsiz suhbatlar zudlik bilan auditi</span>
              </li>
            </ul>
          </div>

          {/* Operator / Seller Card */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-pink-500/50 transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-pink-600/20 text-pink-400 flex items-center justify-center border border-pink-500/30">
              <PhoneCall className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-100">Operator Mobile PWA</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Sotuvchi smenaga kiradi, lidlarni boshqaradi, WebRTC dialer orqali qo'ng'iroq qiladi va o'zining AI scorecard ballini ko'radi.
            </p>
            <ul className="space-y-2 text-xs text-slate-300 font-semibold pt-2">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Mikrofon orqali real-time ovoz yozish</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Facebook Lidlarini avto-qabul qilish</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-extrabold uppercase">
            <span>⚡ SOT AI Garantiya: Eng Hamyonbop va Shaffof Tariflar</span>
          </div>
          <h2 className="text-3xl font-black text-slate-100">Bozordagi Eng Kuchli AI Sotuv CRM Tarifi</h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Kompaniyangiz hajmi va sotuvchilar soniga mos ravishda qulay va hamyonbop tarif rejalarini tanlang
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Starter Plan */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px] font-extrabold uppercase">
                Boshlang'ich Tarif
              </span>
              <h4 className="text-lg font-bold text-slate-100 mt-2">Boshlang'ich (Starter)</h4>
              <p className="text-xs text-slate-400 mt-1">Kichik sotuv jamoalari va startaplar uchun</p>
              <div className="mt-4 flex items-baseline">
                <span className="text-3xl font-black text-slate-100">400,000</span>
                <span className="text-xs text-slate-400 ml-1 font-semibold">UZS / oyiga</span>
              </div>
            </div>
            <ul className="space-y-3 text-xs text-slate-300 font-medium">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>3 tagacha sotuvchi operatori</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>1,000 daqiqa AI transkripsiya</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Gemini 1.5 Flash STT Scorecard</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>ROP Sifat Auditi &amp; Lidlar Kanbani</span>
              </li>
            </ul>
            <button
              onClick={() => onOpenLogin('rop')}
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors"
            >
              Tanlash
            </button>
          </div>

          {/* Pro Plan - Featured */}
          <div className="p-6 rounded-3xl bg-gradient-to-b from-indigo-950/60 to-slate-900 border-2 border-indigo-500 shadow-2xl relative space-y-6">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[10px] font-black uppercase tracking-wider shadow-md">
              Eng Ommabop Tarif
            </span>
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-extrabold uppercase border border-indigo-500/30">
                PRO Imkoniyatlar
              </span>
              <h4 className="text-lg font-bold text-slate-100 mt-2">Professional (PRO)</h4>
              <p className="text-xs text-indigo-300 mt-1">O'sayotgan va faol sotuv bo'limlari uchun</p>
              <div className="mt-4 flex items-baseline">
                <span className="text-3xl font-black text-slate-100">1,300,000</span>
                <span className="text-xs text-slate-400 ml-1 font-semibold">UZS / oyiga</span>
              </div>
            </div>
            <ul className="space-y-3 text-xs text-slate-300 font-medium">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>10 tagacha sotuvchi operatori</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>3,500 daqiqa AI transkripsiya</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Telegram Bot Tezkor Xabarnomasi</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>amoCRM &amp; Bitrix24 Avto-Integratsiya</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Facebook Lead Ads Form &amp; Stage Mapping</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>E'tirozlar Xaritasi &amp; Bitim Yo'qotilishi Analitikasi</span>
              </li>
            </ul>
            <button
              onClick={() => onOpenLogin('ceo')}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs shadow-lg shadow-indigo-600/30 transition-transform active:scale-95"
            >
              Hozir Boshlash
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-extrabold uppercase border border-purple-500/30">
                Maksimal Paket
              </span>
              <h4 className="text-lg font-bold text-slate-100 mt-2">Enterprise (Kompaniya)</h4>
              <p className="text-xs text-slate-400 mt-1">Yirik korxonalar va xoldinglar uchun</p>
              <div className="mt-4 flex items-baseline">
                <span className="text-3xl font-black text-slate-100">4,000,000</span>
                <span className="text-xs text-slate-400 ml-1 font-semibold">UZS / oyiga</span>
              </div>
            </div>
            <ul className="space-y-3 text-xs text-slate-300 font-medium">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Cheksiz sotuvchilar va operatorlar</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>10,000 daqiqa AI audio tahlili</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Shaxsiy Prompt va Skript Sozlamasi</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Oflayn Yuzma-yuz Suhbat Yozgich</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>24/7 Shaxsiy AI Menejer Yordami</span>
              </li>
            </ul>
            <button
              onClick={() => onOpenLogin('ceo')}
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors"
            >
              Bog'lanish
            </button>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-8 bg-slate-950 text-center text-xs text-slate-500 space-y-2">
        <p>&copy; 2026 SOT AI (sotai.uz) Platformasi. Barcha huquqlar himoyalangan.</p>
        <p className="text-[11px] text-slate-600">Sotuv metodologiyasi va AI tahlil infratuzilmasi bazasida yaratilgan.</p>
      </footer>

    </div>
  );
};
