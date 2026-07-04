import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

const FAQS = [
  {
    question: "Bagaimana platform ini membantu kepala sekolah?",
    answer: "Platform ini menyediakan dashboard analitik komprehensif yang menampilkan data minat, bakat, dan performa siswa secara realtime. Ini membantu kepala sekolah dalam mengambil keputusan strategis terkait kurikulum dan program pengembangan sekolah."
  },
  {
    question: "Apakah RPP Generator sesuai dengan standar Kurikulum Merdeka?",
    answer: "Ya, RPP Generator kami selalu diperbarui mengikuti pedoman terbaru dari Kemendikbudristek. Modul ajar yang dihasilkan sudah mencakup profil pelajar pancasila, tujuan pembelajaran, asesmen, dan langkah-langkah berdiferensiasi."
  },
  {
    question: "Berapa lama waktu yang dibutuhkan siswa untuk tes minat bakat?",
    answer: "Tes ini dirancang untuk sangat efisien. Hanya membutuhkan sekitar 100 detik hingga 5 menit bagi siswa untuk merespons pertanyaan monolog interaktif kami, dan AI akan langsung memetakan kecenderungan minat dan bakat mereka."
  },
  {
    question: "Bagaimana keamanan data siswa dan sekolah?",
    answer: "Keamanan data adalah prioritas utama kami. Seluruh data disimpan di server cloud tersertifikasi ISO dengan enkripsi end-to-end. Kami mematuhi regulasi perlindungan data privasi yang berlaku dan tidak pernah membagikan data kepada pihak ketiga."
  },
  {
    question: "Bisakah diintegrasikan dengan sistem informasi sekolah yang sudah ada?",
    answer: "Tentu. Kami menyediakan API dan dukungan teknis untuk memastikan platform kami dapat terintegrasi dengan mulus dengan Sistem Informasi Manajemen (SIM) sekolah Anda yang sudah berjalan."
  }
];

function FAQItem({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) {
  return (
    <div className="border-b border-slate-200/60 last:border-0">
      <button
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
        onClick={onClick}
      >
        <span className={cn(
          "font-bold text-lg transition-colors",
          isOpen ? "text-blue-600" : "text-slate-800 group-hover:text-blue-500"
        )}>
          {question}
        </span>
        <div className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 transition-all duration-300 shrink-0 ml-4",
          isOpen ? "rotate-180 bg-blue-100 text-blue-600" : "group-hover:bg-slate-200 text-slate-500"
        )}>
          <ChevronDown className="w-5 h-5" />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-6 pr-12 text-slate-600 font-medium leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-900 mb-4">
            Pertanyaan Umum
          </h2>
          <p className="text-slate-600 text-lg font-medium max-w-2xl mx-auto">
            Temukan jawaban tentang bagaimana kami dapat membantu transformasi digital di sekolah Anda.
          </p>
        </div>

        <div className="glass-card bg-white/70 backdrop-blur-xl border border-white/80 rounded-[2rem] p-6 md:p-10 shadow-xl">
          {FAQS.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
