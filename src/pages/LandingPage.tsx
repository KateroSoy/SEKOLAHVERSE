import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { ArrowRight, Wand2, Atom, Terminal, ScrollText, LineChart, Fingerprint, Grid3X3, AlignLeft } from 'lucide-react';
import { cn } from '../lib/utils';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { AdminStatsCard } from '../components/AdminStatsCard';
import { ScrollProgress } from '../components/ScrollProgress';
import { TestimonialSlider } from '../components/TestimonialSlider';
import { FAQSection } from '../components/FAQSection';
import { BackgroundBlobs } from '../components/BackgroundBlobs';

export default function LandingPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="min-h-screen bg-transparent text-slate-900 overflow-x-hidden relative">
      <ScrollProgress />
      <BackgroundBlobs />
      <AnimatedBackground />
      
      <div className="relative z-10">
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial="hidden"
                animate="show"
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
                  }
                }}
                className="flex flex-col items-start text-left"
              >
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
                    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-white font-medium text-sm mb-6 shadow-lg"
                >
                  <Wand2 className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-700">Khusus siswa SMA/SLTA</span>
                </motion.div>
                
                <motion.h1 
                  variants={{
                    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
                    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                  }}
                  className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight text-slate-900 leading-[1.1] mb-6 drop-shadow-sm"
                >
                  Kenali Potensi Siswa Lebih Cepat, <span className="text-slate-500">Tanpa Kuesioner Panjang</span>
                </motion.h1>
                
                <motion.p 
                  variants={{
                    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
                    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                  }}
                  className="text-lg md:text-xl text-slate-600 max-w-xl mb-8 leading-relaxed font-medium"
                >
                  Platform memetakan minat, bakat, dan gaya belajar siswa SMA lewat analisis berbasis AI. Tanpa kuesioner panjang, dengan dukungan riset terkemuka.
                </motion.p>
                
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
                    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                  }}
                  className="flex flex-col sm:flex-row items-center justify-start gap-4 w-full"
                >
                  <Link to="/login" className="w-full sm:w-auto flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 hover:-translate-y-0.5">
                    <span>Coba untuk Sekolah</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a href="#fitur" className="w-full sm:w-auto flex items-center justify-center h-12 px-6 rounded-full glass-card text-slate-700 font-bold hover:bg-white/60 transition-all shadow-lg border border-white/60">
                    Lihat Cara Kerja
                  </a>
                </motion.div>
              </motion.div>

              {/* Glass Card Showcase */}
              <motion.div
                initial={{ opacity: 0, x: 50, filter: 'blur(20px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1, delay: 0.4 }}
                className="relative"
              >
                <div className="glass-card rounded-[2rem] p-8 text-slate-900 max-w-md mx-auto relative z-20 backdrop-blur-2xl bg-white/60">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-lg">
                      <Atom className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl">Laporan Minat Bakat</h3>
                      <p className="text-sm text-slate-500 font-medium">Siswa SMA · 100 detik</p>
                    </div>
                    <div className="ml-auto px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold tracking-wide">
                      SELESAI
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    {[
                      { label: 'Minat Sains', value: 82 },
                      { label: 'Bakat Analitis', value: 76 },
                      { label: 'Gaya Belajar', value: 68 },
                      { label: 'Potensi Karier', value: 71 },
                    ].map(stat => (
                      <div key={stat.label} className="flex items-center gap-4">
                        <span className="text-sm font-semibold w-28 text-slate-700">{stat.label}</span>
                        <div className="flex-1 h-2.5 bg-white rounded-full overflow-hidden shadow-inner">
                          <div className="h-full bg-slate-800 rounded-full" style={{ width: `${stat.value}%` }}></div>
                        </div>
                        <span className="text-sm font-bold w-6 text-right">{stat.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/50 p-4 rounded-2xl border border-white/60">
                      <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Minat Dominan</div>
                      <div className="font-bold text-sm">Sains & Teknologi</div>
                    </div>
                    <div className="bg-white/50 p-4 rounded-2xl border border-white/60">
                      <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Gaya Belajar</div>
                      <div className="font-bold text-sm">Visual-Kinestetik</div>
                    </div>
                  </div>
                </div>

                {/* Floating elements behind */}
                <div className="absolute -top-10 -left-16 w-64 z-30 animate-blob">
                  <AdminStatsCard title="Total Students" value="5,800" trend={{ value: 12, isPositive: true }} type="students" />
                </div>
                <div className="absolute -bottom-10 -right-16 w-64 z-30 animate-blob" style={{ animationDelay: '2s' }}>
                  <AdminStatsCard title="Completion Rate" value="85%" trend={{ value: 5, isPositive: true }} type="completion" />
                </div>
                <div className="absolute top-32 -right-8 glass-card p-4 rounded-2xl z-10 animate-blob" style={{ animationDelay: '4s' }}>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                    <span className="text-sm font-bold text-slate-800">Berjalan Rekam monolog</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Marquee Section */}
        <div className="w-full overflow-hidden py-6 bg-white/40 backdrop-blur-xl border-y border-white/60 flex shadow-sm">
          {[...Array(2)].map((_, cIdx) => (
            <div key={cIdx} className="flex whitespace-nowrap animate-marquee shrink-0">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center gap-8 px-4 text-slate-400 font-display font-bold text-2xl uppercase tracking-wider">
                  <span>MINAT BAKAT</span>
                  <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                  <span>SKILL TEST</span>
                  <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                  <span>TOEFL</span>
                  <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                  <span>RPP GENERATOR</span>
                  <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                  <span>AI PLAYGROUND</span>
                  <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                  <span>MANAJEMEN SEKOLAH</span>
                  <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Product Showcase */}
        <section id="fitur" className="py-32 relative overflow-hidden glass rounded-[3rem] mx-4 md:mx-10 my-10 border border-white/20">
          <div className="max-w-7xl mx-auto px-6 relative z-10 text-slate-900">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
              <div>
                <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
                  Ekosistem Lengkap
                </h2>
                <p className="text-slate-600 text-lg max-w-xl font-medium">
                  Modul terintegrasi yang dirancang khusus untuk kebutuhan siswa, guru, dan manajemen sekolah.
                </p>
              </div>
              
              <div className="flex items-center gap-2 p-1 bg-white/40 rounded-xl border border-white/60 shadow-inner">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={cn("p-2 rounded-lg transition-colors font-medium", viewMode === 'grid' ? "bg-white shadow-sm text-blue-600" : "text-slate-500 hover:text-slate-900")}
                >
                  <Grid3X3 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={cn("p-2 rounded-lg transition-colors font-medium", viewMode === 'list' ? "bg-white shadow-sm text-blue-600" : "text-slate-500 hover:text-slate-900")}
                >
                  <AlignLeft className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className={cn(
              "grid gap-6 transition-all",
              viewMode === 'grid' ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
            )}>
              {[
                { id: '01', title: 'Test Minat Bakat', desc: 'Analisis kecenderungan minat, gaya belajar, dan potensi karier.', icon: Atom, color: 'bg-indigo-100 text-indigo-600' },
                { id: '02', title: 'Test Skill', desc: 'Uji kompetensi literasi digital, problem solving, dan logika.', icon: Terminal, color: 'bg-emerald-100 text-emerald-600' },
                { id: '03', title: 'RPP Generator', desc: 'Buat RPP Kurikulum Merdeka & K13 otomatis dengan AI dalam detik.', icon: ScrollText, color: 'bg-blue-100 text-blue-600' },
                { id: '04', title: 'AI Playground', desc: 'Asisten cerdas untuk merangkum, simulasi interview, dan tutor belajar.', icon: Wand2, color: 'bg-purple-100 text-purple-600' },
                { id: '05', title: 'Laporan Akademik', desc: 'Visualisasi data nilai dan perkembangan siswa secara komprehensif.', icon: LineChart, color: 'bg-orange-100 text-orange-600' },
                { id: '06', title: 'Manajemen Sekolah', desc: 'Kelola data siswa, guru, kelas, dan absensi dalam satu dashboard terpusat.', icon: Fingerprint, color: 'bg-rose-100 text-rose-600' },
            ].map((feature, i) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "group glass-card rounded-3xl p-8 hover:-translate-y-2 hover:shadow-2xl hover:border-white transition-all duration-500 bg-white/60 backdrop-blur-xl border border-white/80",
                  viewMode === 'list' ? "flex flex-col md:flex-row md:items-center gap-8" : "flex flex-col"
                )}
              >
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-md bg-white", feature.color, viewMode === 'list' && "mb-0 shrink-0")}>
                  <feature.icon className="w-7 h-7" />
                </div>
                
                <div className="flex-1">
                  <div className="text-sm font-mono text-blue-600/70 font-bold mb-2">{feature.id}</div>
                  <h3 className="font-display font-bold text-2xl text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed font-medium">
                    {feature.desc}
                  </p>
                </div>
                
                {viewMode === 'list' && (
                  <div className="shrink-0 mt-6 md:mt-0">
                    <Link to="/login" className="flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 bg-white/80 px-4 py-2 rounded-xl">
                      <span>Lihat Detail</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* RPP Feature Highlight */}
      <section id="rpp" className="py-32 glass rounded-[3rem] mx-4 md:mx-10 my-10 border border-white/20 text-slate-900 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 text-blue-600 font-bold text-sm mb-6 border border-blue-500/30 shadow-sm">
              <Wand2 className="w-4 h-4" />
              <span>AI Powered</span>
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
              RPP Generator <br/>Otomatis & Presisi
            </h2>
            <p className="text-slate-600 font-medium text-lg mb-8 leading-relaxed max-w-lg">
              Hemat waktu guru berjam-jam. Cukup masukkan mata pelajaran, kelas, dan topik, AI kami akan merancang RPP Kurikulum Merdeka atau K13 yang terstruktur dan siap digunakan.
            </p>
            
            <ul className="space-y-4 mb-10">
              {['Format standar nasional', 'Termasuk rubrik penilaian & LKPD', 'Export langsung ke PDF/Word', 'Tersimpan otomatis di Cloud'].map(item => (
                <li key={item} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            
            <Link to="/login" className="inline-flex items-center gap-2 h-14 px-8 rounded-full bg-white text-blue-600 font-bold hover:bg-slate-50 shadow-md transition-colors border border-white/60">
              Coba Generator RPP
            </Link>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl border border-white/40 bg-white/70 backdrop-blur-md p-6 overflow-hidden shadow-2xl">
              <div className="flex gap-2 mb-6 border-b border-slate-200 pb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="space-y-4 font-mono text-sm">
                <div className="flex gap-4 items-center">
                  <span className="text-slate-500 font-bold w-24">Mapel:</span>
                  <span className="text-blue-600 bg-blue-500/10 px-2 py-1 rounded font-bold">Informatika</span>
                </div>
                <div className="flex gap-4 items-center">
                  <span className="text-slate-500 font-bold w-24">Kelas:</span>
                  <span className="text-emerald-600 bg-emerald-500/10 px-2 py-1 rounded font-bold">X (Fase E)</span>
                </div>
                <div className="flex gap-4 items-center">
                  <span className="text-slate-500 font-bold w-24">Topik:</span>
                  <span className="text-slate-800 font-bold">Algoritma & Pemrograman Dasar</span>
                </div>
                <div className="h-px w-full bg-slate-200 my-4"></div>
                <div className="text-slate-400 font-bold">Generating output...</div>
                <div className="space-y-2 pt-2">
                  <div className="h-4 bg-slate-200 rounded w-3/4 animate-pulse"></div>
                  <div className="h-4 bg-slate-200 rounded w-full animate-pulse"></div>
                  <div className="h-4 bg-slate-200 rounded w-5/6 animate-pulse"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2 animate-pulse"></div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-8 bg-blue-600 text-white p-4 rounded-2xl shadow-xl border border-blue-500 flex items-center gap-4"
            >
              <div className="bg-white/20 p-2 rounded-lg">
                <ScrollText className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-lg">RPP Siap!</p>
                <p className="text-blue-200 text-sm font-medium">Dalam 3 Detik</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <TestimonialSlider />
      
      <FAQSection />

      {/* Pricing Section */}
      <section id="harga" className="py-32 glass rounded-[3rem] mx-4 md:mx-10 my-10 border border-white/20 shadow-xl">
        <div className="max-w-7xl mx-auto px-6 text-slate-900">
          <div className="text-center mb-20">
            <h2 className="font-display font-bold text-4xl md:text-5xl mb-6 drop-shadow-md text-white">
              Investasi untuk Kualitas
            </h2>
            <p className="text-lg text-white max-w-2xl mx-auto font-medium drop-shadow-md">
              Pilih paket yang sesuai dengan ukuran dan kebutuhan sekolah Anda. Skalakan fasilitas pendidikan digital dengan mudah.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Starter Sekolah', price: 'Rp 499rb', period: '/bulan', desc: 'Untuk sekolah kecil & menengah', features: ['Hingga 200 Siswa', 'Tes Minat Bakat Dasar', 'RPP Generator (100/bulan)', 'Dashboard Standard', 'Support Email'] },
              { name: 'Growth Sekolah', price: 'Rp 1.49jt', period: '/bulan', desc: 'Pilihan paling populer', features: ['Hingga 1000 Siswa', 'Semua Jenis Tes & TOEFL', 'RPP Generator (Unlimited)', 'AI Playground', 'Laporan Akademik Lengkap', 'Priority Support'], popular: true },
              { name: 'Enterprise Yayasan', price: 'Custom', period: '', desc: 'Untuk grup sekolah multi-cabang', features: ['Unlimited Siswa', 'Custom Domain', 'Manajemen Multi-Cabang', 'Integrasi API Khusus', 'Dedicated Account Manager'] }
            ].map((plan, i) => (
              <div key={plan.name} className={cn(
                "relative bg-white/70 backdrop-blur-xl rounded-3xl p-8 border transition-transform hover:-translate-y-2",
                plan.popular ? "border-blue-500 shadow-2xl shadow-blue-600/30 ring-1 ring-blue-500 scale-105 z-10" : "border-white/80 shadow-lg"
              )}>
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                    Paling Populer
                  </div>
                )}
                <h3 className="font-display font-bold text-2xl text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-slate-600 font-medium text-sm mb-6">{plan.desc}</p>
                <div className="mb-8">
                  <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                  <span className="text-slate-500 font-medium">{plan.period}</span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                      </div>
                      <span className="text-slate-700 font-medium">{f}</span>
                    </li>
                  ))}
                </ul>
                
                <Link to="/login" className={cn(
                  "flex items-center justify-center w-full h-12 rounded-xl font-bold transition-colors border shadow-md",
                  plan.popular ? "bg-blue-600 text-white hover:bg-blue-700 border-blue-500" : "bg-white text-blue-600 hover:bg-slate-50 border-white/80"
                )}>
                  Pilih Paket
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-32 glass rounded-[3rem] mx-4 md:mx-10 mb-10 text-slate-900 relative overflow-hidden border border-white/20 shadow-xl">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-400/20 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-display font-bold text-4xl md:text-6xl mb-8 leading-tight drop-shadow-md text-white">
            Bangun Sekolah yang Lebih Cerdas, Terukur, dan Siap Masa Depan.
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/login" className="w-full sm:w-auto h-14 px-10 rounded-full bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center">
              Coba Platform
            </Link>
            <button className="w-full sm:w-auto h-14 px-10 rounded-full bg-white text-blue-600 font-bold hover:bg-slate-50 transition-all border border-transparent shadow-lg hover:-translate-y-1">
              Jadwalkan Demo
            </button>
          </div>
        </div>
      </section>
      </div>

      <Footer />
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
          width: fit-content;
        }
      `}</style>
    </div>
  );
}

