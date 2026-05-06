/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  ChevronDown, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  Brain, 
  Sword, 
  Coins, 
  TrendingUp, 
  Gift,
  ArrowRight,
  ShieldAlert,
  Play,
  Users
} from 'lucide-react';
import { useState } from 'react';

const WHATSAPP_LINK = "https://wa.me/244951668022?text=Quero%20fazer%20meu%20investimento%20AGORA%20para%20adquirir%20o%20treinamento%20de%20*ARBITRAGEM_DE_MOEDAS*";
const LOGO_URL = "https://lh3.googleusercontent.com/d/1umptB_HVu49wLQ5JiKBFqgPFZwaqRu_w";
const MENTOR_URL = "https://lh3.googleusercontent.com/d/1KP55lmWhP94pXozGmeVHXJEyJHPPaomg";
const YOUTUBE_VIDEOS = {
  hero: "R9-7W9M-zRU",
  testimony1: "_z8mO_L68Qk",
  testimony2: "m0H8yV4C8v8",
  results: "m0H8yV4C8v8"
};

const modules = [
  {
    icon: <Brain className="w-8 h-8 text-brand-red" />,
    title: "00 - Reprogramação Mental",
    description: "Rompa com a mentalidade limitante de escassez e assuma o mindset vencedor para conquistar resultados abundantes."
  },
  {
    icon: <Sword className="w-8 h-8 text-brand-red" />,
    title: "MODULO 1: Preparando o Armamento",
    description: "Fundamentos das arbitragens: o que são, como funcionam e como usá-las a seu favor para gerar lucro real."
  },
  {
    icon: <Coins className="w-8 h-8 text-brand-red" />,
    title: "MODULO 2: Carregando as Munições",
    description: "Estruturação de contas fiduciárias e não fiduciárias em corretoras e carteiras digitais indispensáveis."
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-brand-red" />,
    title: "MODULO 3: Dinheiro no Bolso",
    description: "Prática real: execução de arbitragens direta, triangular, espacial e estatística com acompanhamento passo a passo."
  },
  {
    icon: <Gift className="w-8 h-8 text-brand-red" />,
    title: "MODULO 4 & 5: Do Zero ao Dinheiro + BÔNUS",
    description: "Estratégias avançadas, marketing digital e acesso a uma biblioteca exclusiva de bônus raros."
  }
];

const faqs = [
  { q: "Isso tem algo a ver com opções binárias ou apostas?", a: "Absolutamente não. Arbitragem é uma estratégia de mercado baseada em discrepâncias reais de preços entre exchanges." },
  { q: "Precisarei investir mais dinheiro do meu bolso?", a: "Sim, para operar você precisará de capital de giro, mas o treinamento ensina como começar de forma estratégica." },
  { q: "Qual o valor mínimo para começar?", a: "O treinamento aborda estratégias para diferentes níveis de capital, permitindo começar com valores acessíveis conforme sua realidade." },
  { q: "Em quanto tempo começo a ganhar?", a: "Isso depende da sua dedicação e velocidade de aplicação, mas o treinamento é focado em resultados práticos imediatos." }
];

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const VideoModal = () => (
    activeVideo ? (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
        <div className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <button 
            onClick={() => setActiveVideo(null)}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center hover:bg-brand-red transition-colors"
          >
            ✕
          </button>
          <iframe 
            src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
            className="w-full h-full"
            placeholder="Loading video..."
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    ) : null
  );

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden relative">
      {/* Background Ambient Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-red/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[150px] rounded-full" />
        <div className="absolute top-[40%] right-[10%] w-[30%] h-[30%] bg-brand-red/5 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-blue-900/10 blur-[130px] rounded-full" />
      </div>

      <VideoModal />
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={LOGO_URL} 
              alt="Above Logo" 
              className="h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="font-bold text-xl tracking-tight hidden sm:block">ABOVE <span className="text-brand-red">ARBITRAGEM</span></span>
          </div>
          <motion.a 
            href={WHATSAPP_LINK}
            target="_blank"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:flex items-center gap-2 bg-brand-red px-6 py-2.5 rounded-full font-semibold shimmer shadow shadow-brand-red/20"
          >
            Falar com Suporte
          </motion.a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(225,29,72,0.15),rgba(37,99,235,0.1),transparent_60%)]" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-red/10 border border-brand-red/20 mb-6 font-semibold text-brand-red text-sm uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
              </span>
              Treinamento Online Oficial
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              ARBITRAGEM <br />
              <span className="text-brand-red italic underline decoration-white/10">DE MOEDAS</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-xl">
              A estratégia de negócio que me permitiu faturar mais de 2 milhões de Kwanzas em apenas 7 dias. Transforme seu smartphone em uma máquina de lucro global.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a 
                href={WHATSAPP_LINK}
                target="_blank"
                whileHover={{ scale: 1.05 }}
                className="bg-brand-red text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 shimmer glow-red"
              >
                COMEÇAR AGORA <ArrowRight className="w-5 h-5" />
              </motion.a>
              <div className="flex items-center gap-4 px-4">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-dark bg-gray-800 flex items-center justify-center text-xs font-bold text-gray-400">
                      U{i}
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-brand-dark bg-brand-red flex items-center justify-center text-xs font-bold">
                    +500
                  </div>
                </div>
                <div className="text-sm text-gray-500 font-medium tracking-tight">Alunos já lucrando</div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 bg-gray-900/50 aspect-video flex items-center justify-center">
              {/* Profile Image / Mock Video */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent opacity-60" />
              <img 
                src={MENTOR_URL} 
                alt="Mentor Eurico Lourenço"
                className="w-full h-full object-cover brightness-100 hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <motion.button 
                onClick={() => setActiveVideo(YOUTUBE_VIDEOS.hero)}
                whileHover={{ scale: 1.1 }}
                className="absolute z-20 w-16 h-16 bg-brand-red rounded-full flex items-center justify-center shadow-2xl shadow-brand-red/50 cursor-pointer"
              >
                <Play className="w-6 h-6 fill-white ml-1" />
              </motion.button>
              <div className="absolute bottom-6 left-6 z-20">
                <div className="text-xs uppercase tracking-[0.2em] text-brand-red font-bold mb-1">Mentor Principal</div>
                <div className="text-2xl font-bold">Eurico Lourenço</div>
              </div>
            </div>
            {/* Floating decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-red/20 blur-3xl rounded-full" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-600/20 blur-3xl rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Proof Section */}
      <section className="py-20 bg-white/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h2 {...fadeIn} className="text-3xl md:text-5xl font-black mb-12">
            RESULTADOS <span className="text-brand-red">EXPONENCIAIS</span>
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              {...fadeIn} 
              transition={{ delay: 0.2 }}
              className="bg-brand-dark border border-white/10 p-8 rounded-2xl"
            >
              <div className="text-4xl font-black text-brand-red mb-2 underline decoration-white/10">+2.000.000 Kz</div>
              <p className="text-gray-400 font-medium">Em apenas 7 dias de operação</p>
            </motion.div>
            <motion.div 
              {...fadeIn} 
              transition={{ delay: 0.3 }}
              className="bg-brand-dark border border-white/10 p-8 rounded-2xl"
            >
              <div className="text-4xl font-black text-brand-red mb-2">+50</div>
              <p className="text-gray-400 font-medium">Video-aulas de alta qualidade</p>
            </motion.div>
            <motion.div 
              {...fadeIn} 
              transition={{ delay: 0.4 }}
              className="bg-brand-dark border border-white/10 p-8 rounded-2xl"
            >
              <div className="text-4xl font-black text-brand-red mb-2">5+ Módulos</div>
              <p className="text-gray-400 font-medium">Do básico ao topo do mercado</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video Content Section */}
      <section className="py-24 px-4 bg-white/5 border-b border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter">ASSISTA E <span className="text-brand-red">COMPROVE</span></h2>
            <p className="text-gray-400 max-w-xl mx-auto">Clique nos vídeos abaixo para ver resultados reais direto do nosso canal oficial.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              {...fadeIn}
              className="group relative cursor-pointer"
              onClick={() => setActiveVideo(YOUTUBE_VIDEOS.testimony1)}
            >
              <div className="aspect-video rounded-3xl overflow-hidden bg-white/5 border border-white/10 group-hover:border-brand-red/50 transition-all shadow-2xl relative">
                <img 
                  src={`https://img.youtube.com/vi/${YOUTUBE_VIDEOS.testimony1}/maxresdefault.jpg`} 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  alt="Thumbnail Aluno Casa"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-brand-red rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-white ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-bold text-xl line-clamp-1 group-hover:text-brand-red transition-colors">Aluno comprou uma CASA com lucros</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="group relative cursor-pointer"
              onClick={() => setActiveVideo(YOUTUBE_VIDEOS.testimony2)}
            >
              <div className="aspect-video rounded-3xl overflow-hidden bg-white/5 border border-white/10 group-hover:border-brand-red/50 transition-all shadow-2xl relative">
                <img 
                  src={`https://img.youtube.com/vi/${YOUTUBE_VIDEOS.testimony2}/maxresdefault.jpg`} 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  alt="Thumbnail Platina Line"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-brand-red rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-white ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-bold text-xl line-clamp-1 group-hover:text-brand-red transition-colors">Vantagens do Digital - Entrevista Oficial</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-24 px-4 bg-brand-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-6">O QUE VOCÊ VAI <span className="text-brand-red underline decoration-white/10">DOMINAR?</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">O treinamento conta com suporte integral e uma metodologia testada por centenas de alunos em Angola e no exterior.</p>
          </div>
          <div className="grid gap-6">
            {modules.map((mod, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="group flex flex-col md:flex-row gap-6 p-8 rounded-3xl bg-gray-900/40 border border-white/5 hover:border-brand-red/30 transition-all cursor-default"
              >
                <div className="shrink-0 p-4 rounded-2xl bg-brand-red/5 border border-brand-red/10 group-hover:bg-brand-red/10 transition-colors">
                  {mod.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-brand-red transition-colors">{mod.title}</h3>
                  <p className="text-gray-400 leading-relaxed font-light">{mod.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-black mb-4">DEPOIMENTOS DE <span className="text-brand-red italic">ALUNOS</span></h2>
              <p className="text-gray-400">Pessoas reais, resultados reais. Veja como a arbitragem mudou a realidade financeira da nossa comunidade.</p>
            </div>
            <div className="flex items-center gap-3 bg-brand-red/10 px-6 py-3 rounded-2xl border border-brand-red/20 animate-pulse">
              <Users className="w-6 h-6 text-brand-red" />
              <span className="font-bold text-brand-red uppercase text-sm tracking-widest">VIP Telegram Ativo</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial Cards */}
            {[1, 2, 3].map(i => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-brand-dark border border-white/10 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/5 blur-3xl -mr-12 -mt-12" />
                <div className="flex text-brand-red mb-4">
                  {[...Array(5)].map((_, j) => <CheckCircle2 key={j} className="w-4 h-4 fill-current mr-1" />)}
                </div>
                <p className="text-gray-300 italic mb-6 leading-relaxed">
                  "O curso é fora de série. Nunca imaginei que com o meu telemóvel poderia ter faturamentos tão altos em tão pouco tempo de aplicação."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-800" />
                  <div>
                    <div className="font-bold">Aluno Exemplo {i}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest">Membro VIP</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Mega Promo */}
      <section className="py-24 px-4 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute inset-0 bg-brand-red/20 blur-[120px] rounded-full -z-10" />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-brand-dark border-2 border-brand-red/30 p-12 md:p-20 rounded-[3rem] shadow-3xl shadow-brand-red/10 relative"
          >
            <div className="inline-block px-8 py-2 bg-brand-red rounded-full font-bold text-sm mb-12 shimmer leading-none">MEGA PROMOÇÃO ATIVA</div>
            
            <div className="flex flex-col items-center gap-4 mb-10">
              <span className="text-gray-500 line-through text-2xl font-medium">250.000 Kz</span>
              <div className="text-7xl md:text-9xl font-black tracking-tighter flex items-start">
                <span className="text-3xl md:text-4xl mt-4 mr-2">KZ</span>
                <span className="text-brand-red drop-shadow-[0_0_15px_rgba(225,29,72,0.3)]">37.990</span>
              </div>
            </div>

            <p className="text-xl text-gray-300 mb-12 max-w-xl mx-auto leading-relaxed">
              Adquira hoje e ganhe acesso vitalício ao drive de aulas + bônus exclusivos de marketing digital.
            </p>

            <motion.a 
              href={WHATSAPP_LINK}
              target="_blank"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto bg-brand-red text-white px-12 py-6 rounded-2xl font-black text-2xl inline-flex items-center gap-4 shadow-xl shadow-brand-red/30 shimmer transition-all mb-8"
            >
              EU QUERO O TREINAMENTO AGORA! <ArrowRight className="w-8 h-8" />
            </motion.a>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">
              <div className="flex flex-col items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-red" />
                Duração Vitalícia
              </div>
              <div className="flex flex-col items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-red" />
                Suporte VIP
              </div>
              <div className="flex flex-col items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-red" />
                Acesso Drive
              </div>
              <div className="flex flex-col items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-red" />
                Bônus Grátis
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4 bg-brand-dark">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-16 tracking-tight">PERGUNTAS <span className="text-brand-red underline decoration-white/10">FREQUENTES</span></h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl border border-white/5 bg-white/5 overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                >
                  <span className="font-bold text-lg">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="p-6 pt-0 text-gray-400 leading-relaxed font-light border-t border-white/5">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-20 px-4 bg-brand-red/5">
        <div className="max-w-4xl mx-auto bg-brand-dark border border-brand-red/20 rounded-[2rem] p-10 text-center">
          <ShieldAlert className="w-16 h-16 text-brand-red mx-auto mb-6 drop-shadow-lg" />
          <h2 className="text-2xl md:text-3xl font-black mb-8 uppercase tracking-wider">Atenção: NÃO COMPRE SE...</h2>
          <div className="grid md:grid-cols-2 gap-6 text-left text-sm font-medium">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0" />
              <span>Pensa pequeno e não quer crescer</span>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0" />
              <span>Não está disposto a sair da zona de conforto</span>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0" />
              <span>Busca dinheiro fácil sem trabalhar</span>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0" />
              <span>Tem medo de novas oportunidades digitais</span>
            </div>
          </div>
          <div className="mt-12">
            <p className="text-gray-400 font-bold mb-6">ESTOU COMPROMETIDO COM O MEU FUTURO E QUERO ADQUIRIR O TREINAMENTO AGORA!!!</p>
            <motion.a 
              href={WHATSAPP_LINK}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-3 bg-brand-red px-10 py-5 rounded-2xl font-black text-xl shimmer"
            >
              SIM, EU QUERO MUDAR DE VIDA! <CheckCircle2 className="w-6 h-6" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-4 border-t border-white/5 mt-12 bg-black/50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 items-start">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img 
                src={LOGO_URL} 
                alt="Above Logo" 
                className="h-10 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="font-bold text-xl tracking-tight uppercase">ABOVE ARBITRAGEM</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed font-light">
              Transformando o mercado de moedas em oportunidades reais para milhares de pessoas em Angola e no mundo.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-colors duration-300">
                <Send className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-colors duration-300">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-bold uppercase tracking-widest text-sm text-brand-red">Contato Rápido</h4>
            <div className="space-y-4">
              <a href={WHATSAPP_LINK} className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5 text-brand-red" />
                <span>+244 951 668 022</span>
              </a>
              <div className="flex items-center gap-3 text-gray-400">
                <Users className="w-5 h-5 text-brand-red" />
                <span>Comunidade Telegram VIP</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold uppercase tracking-widest text-sm text-brand-red">Legal</h4>
            <div className="flex flex-col gap-4 text-gray-500 text-sm font-medium">
              <a href="#" className="hover:text-white transition-colors">Políticas de Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
              <p>© 2021-2026 | Todos os Direitos Reservados</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating CTA for Mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <motion.a 
          href={WHATSAPP_LINK}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-16 h-16 bg-brand-red rounded-full flex items-center justify-center shadow-2xl shadow-brand-red/50 shimmer"
        >
          <MessageCircle className="w-8 h-8" />
        </motion.a>
      </div>
    </div>
  );
}
