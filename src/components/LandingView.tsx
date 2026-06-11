import { useState, FormEvent } from "react";
import { 
  Activity, 
  Users, 
  ArrowRight, 
  Check, 
  MapPin, 
  Mail, 
  Clock, 
  Instagram, 
  ShieldCheck, 
  Cpu, 
  Thermometer, 
  Droplet 
} from "lucide-react";

interface LandingViewProps {
  onStartOnboarding: (preferredProtocol?: string) => void;
}

export default function LandingView({ onStartOnboarding }: LandingViewProps) {
  // Active states for interactive components
  const [activeTrainer, setActiveTrainer] = useState(0);
  const [activeFacility, setActiveFacility] = useState(0);

  // Trainer data
  const trainers = [
    {
      name: "Jaxen Vance",
      role: "Kinematic Specialist",
      image: "https://lh3.googleusercontent.com/aida/AP1WRLv1H8t9eUrB9E0YjMX15wHtyJN2LKpFIgsHbV_je3-AbOlSTgA5YPzQs131Gw3R_4mgaHmCEQTqEojoZZUs5KF-GHNa3Ua6dBeSVwSssU3WEAC6wYpW3pXZ9-Rsyy930ssybe72RZEumBLjoh-ZRYCsPXK7gdKx9vn48gkHdHo91ZShG0gU6hLpkYuklTDnpbC5YEj8NdxzYaS8e4mFXn3JKo4h16kiboZnFfgi-wKN1W2C0G_Dl9sfIYs"
    },
    {
      name: "Eleni Rostova",
      role: "Metabolic Coach",
      image: "https://lh3.googleusercontent.com/aida/AP1WRLsIGoUOpD4eu5khJ29v5hoYrFxCzPGbIHtLoIObDBO_S9P--lezWs2J6MRxjNeDz8PlUdLyldk1MXdwveEqXY849aAM3xQjjYPnkQYvzcq-xgTnBek7bNH_wUt-LGeuN4LVO3efzzBudWRX7K9_AUW5weOwpN1-II-wCumMjTfofzRO_wK66NSIfZipC5phbDs3MMCW6SHT-IKH5QG_kA-k4qp03vHE_48266fJkOJCy7NoX98jfyfqC_w"
    },
    {
      name: "Marcus Thorne",
      role: "Neural Conditioning",
      image: "https://lh3.googleusercontent.com/aida/AP1WRLuBGWHs8lmZbqL8XAlF7jSEez-ussddnqokY10iQVIizZp2TabCvQdtgTJ9xGkuSOBlJPmVusWXbtNFbo_QOSotz_YVjQnUzL-PQvV4NBF0v41dPa6xbJuuup6ZJB_vgzZHUv6KB7YdASkYDuFKALlCLodZ2QcmkA7ePovRmlPg0kU3qyrViUN-8XTzx33kimPEkzYjQT7gANdLKFhCjM6QwqKzDbXTIWco1eqI9OJV3TBV9RN2VScgNWk"
    }
  ];

  // Facility data
  const facilities = [
    {
      title: "Biometric Tracking Zones",
      description: "Real-time telemetry and full-spectrum analysis spaces.",
      image: "https://lh3.googleusercontent.com/aida/AP1WRLvpnffT1XxHjILB_qcKZKztYMjathlduEKOug3qbKSv94jWHVvkH_x7Wo1Q67-y9DrGUWe7oG1sqMOIZNSRPHSK40GEUYAVm30TTLYwYwW6ydMGXlULUwe0EYBvGRVp1wFo6FzvOAAnTcHZCP6BynsiM9TZisxDtajXwk4nO3C88gNTjfAlJpNsFq2q7CFloh1qx61lWeE7tgnZSzqXu-liLfwJy5H0li8RfIW6bSoHgWsEAkySkKORXbI"
    },
    {
      title: "Cryo-Recovery Suites",
      description: "Sub-zero regeneration pods engineered for rapid cellular repair.",
      image: "https://lh3.googleusercontent.com/aida/AP1WRLtUisNPQQcorjFPa-78UeRzG-cXp6b3VIcY6JVGqKXqjn9uwK_tNObKNCBM6_nJlOyX6cm8YeTqvEtNXhVjIaQvkRbdUHi9aSGIdxophzTNXTg-Y6GejVJaTVdOQRj4gHU-0JtptssXc2u0U55qbzn1RZGsrjg-Mo41rIzFj7W82PeJB2Occh3-C2H4W581YGO1ZagOlYb73iVKViypShYWX3XLuPBsrhsOzFcFzm4I8WX0JF15Z9g5Ouo"
    },
    {
      title: "Neural Training Pods",
      description: "Sensory isolation chambers for supreme cognitive focus.",
      image: "https://lh3.googleusercontent.com/aida/AP1WRLtjB1cWoEFmBUGGnu47NsYpCmFcAadG5ft1hfHrEbGa5CeXkxLYyX33oi51c3b3LKVqqHJjOBlGTE4dCZveU7PttdJ98quAjDxDIZpPraYPjMpXXPHjGsxFkjy5nYU5pmqZmclBFPaSXf7p8XRRmFvGjU0xiYAjDwA4meDyeG3a3iFn-jXgoBziIrm38BLzfH3gcg5eA8Fi5a7QuoZuE-67nSGvboX5HrxnJacbjBXXwHvhL5q-Sy_xFw"
    }
  ];

  // Initiate form state
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formProtocol, setFormProtocol] = useState("Strength Engineering");

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail) return;
    // Call onboarding funnel, pre-populating standard parameters
    onStartOnboarding(formProtocol);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="home-landing" className="bg-brand-dark text-on-surface font-sans relative overflow-x-hidden">
      
      {/* Ambient backgrounds mirroring elite high-intensity recovery bays */}
      <div className="ambient-orb bg-brand-cyan w-[600px] h-[600px] top-[-10%] left-[-10%] opacity-20 animate-pulse-slow"></div>
      <div className="ambient-orb bg-brand-violet w-[500px] h-[500px] bottom-[25%] right-[-5%] opacity-25"></div>

      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full bg-brand-surface/40 backdrop-blur-xl border-b border-white/10 z-50 transition-all duration-300 shadow-2xl">
        <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
          <div className="text-2xl font-bold tracking-tighter text-brand-cyan font-display">
            APEX
          </div>
          <div className="hidden md:flex gap-8 items-center text-xs font-mono font-semibold tracking-wider uppercase text-on-surface-variant">
            <button onClick={() => scrollToSection("protocols")} className="text-brand-cyan border-b-2 border-brand-cyan pb-1 hover:text-white transition-colors duration-300 cursor-pointer">Programs</button>
            <button onClick={() => scrollToSection("vanguard")} className="hover:text-white transition-colors duration-300 cursor-pointer">Trainers</button>
            <button onClick={() => scrollToSection("membership")} className="hover:text-white transition-colors duration-300 cursor-pointer">Membership</button>
            <button onClick={() => scrollToSection("nexus-facilities")} className="hover:text-white transition-colors duration-300 cursor-pointer">Facilities</button>
          </div>
          <button 
            id="nav-join-btn"
            onClick={() => onStartOnboarding()}
            className="bg-brand-cyan text-brand-dark font-mono text-xs font-bold px-6 py-3 rounded-full hover:shadow-[0_0_20px_rgba(0,219,231,0.6)] hover:bg-white transition-all cursor-pointer"
          >
            Join the Elite
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Hero Performance Athlete Background" 
            className="w-full h-full object-cover opacity-50 mix-blend-luminosity filter brightness-90" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqxZaZu-BkvqWqXW10PnRGAyonyeWbGfpgVMMPSXjuDVXtZmQSqkhxI0jRqOjmPSvcAAEdl-514fGfGEITefa_J0IFO1OOvpiStqFZ0QoSIdpKol0PaDXukWhMLGwQsqHEdXiwCDwRVQxJI3UoxsAqHeP9KA9IZTCLkd4Z8eAgrbfvFgLDk_POrYAKt6kePgxc8JXxYQ9si4GcSPN9sTCOU6kGSqvs1EfKQJcvNVzurUqL1CQVY6jNieFQw6-zcFY5_aHVk1s1Cxg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full grid md:grid-cols-12 gap-8">
          <div className="md:col-span-9 flex flex-col items-start gap-6">
            <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan glow-cyan animate-pulse"></span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#00dbe7]">System Online</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-8xl font-black tracking-tighter text-white leading-none uppercase">
              EVOLVE<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-violet">
                BEYOND
              </span>
            </h1>

            <p className="font-sans text-lg md:text-xl text-on-surface-variant max-w-xl leading-relaxed">
              Where elite performance meets high-tech precision. Enter a new era of biometric tracking, engineered recovery, and relentless progress.
            </p>

            <div className="flex flex-wrap gap-4 mt-4">
              <button 
                id="hero-start-btn"
                onClick={() => onStartOnboarding()}
                className="bg-brand-cyan text-brand-dark font-mono text-xs font-bold px-8 py-4 rounded-full hover:shadow-[0_0_25px_rgba(0,219,231,0.7)] hover:bg-white transition-all cursor-pointer"
              >
                Start Your Evolution
              </button>
              <button 
                onClick={() => scrollToSection("protocols")}
                className="glass-panel text-white font-mono text-xs font-bold px-8 py-4 rounded-full hover:bg-white/10 transition-all cursor-pointer"
              >
                Explore Protocols
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div id="phi-img-container" className="relative rounded-3xl overflow-hidden glass-panel group order-2 md:order-1 lg:max-w-md">
            <img 
              alt="Athlete High-Intensity Kinetic Training" 
              className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 mix-blend-lighten" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaDMhpTEtatEdLy_K-aeF5AROkl6LfPKmCBJI7_KY0xR0RrAWLxvFSaAKSxBtv0UNslAkUvYUZiieGKvcs7hvEhruIlzcL-AzurEBMVBAFEbxzKvrzu3vievnMgRgpoZv8c5rxBdkbhlyejTNpYbQ-_OmJxLvHY0bxFg3tbbXSGUAaBe5L7SUdVGKaCyd9_1rRkpwdk1ybvJetqTsCPCs_wQdRolglpPk0Z8d2iokzh7wbaKHr9XSMMZCPBAUVFNqmWhdOmR5K20s"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent"></div>
          </div>
          
          <div className="flex flex-col gap-6 order-1 md:order-2">
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight uppercase">
              Data-Driven <span className="text-brand-cyan">Gains</span>
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
              We eliminate guesswork. Every rep, every beat, and every metabolic shift is tracked, analyzed, and optimized. Our environment is engineered for those who demand measurable supremacy.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <div className="glass-panel p-6 rounded-2xl border-l-[3px] border-l-brand-cyan flex flex-col gap-3">
                <div className="bg-brand-cyan/10 p-2.5 rounded-full w-fit">
                  <Activity className="text-brand-cyan w-6 h-6" />
                </div>
                <h3 className="font-mono text-xs font-bold text-white uppercase tracking-wider">Real-Time Metrics</h3>
                <p className="text-xs text-on-surface-variant">Continuous biometric telemetry and system oversight.</p>
              </div>
              <div className="glass-panel p-6 rounded-2xl border-l-[3px] border-l-brand-violet flex flex-col gap-3">
                <div className="bg-brand-violet/10 p-2.5 rounded-full w-fit">
                  <Users className="text-brand-violet w-6 h-6" />
                </div>
                <h3 className="font-mono text-xs font-bold text-white uppercase tracking-wider">Elite Community</h3>
                <p className="text-xs text-on-surface-variant">Surround yourself with hyper-advanced performance profiles.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Protocols Section (Bento Grid) */}
      <section id="protocols" className="py-24 px-6 md:px-12 relative z-10 bg-brand-surface/40">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="h-1 w-12 bg-brand-cyan mb-4 rounded-full"></div>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-tight uppercase">
              Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-violet">Protocols</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-12 gap-6">
            
            {/* Bento Card 1 - Strength Engineering (Wide) */}
            <div className="md:col-span-8 glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group min-h-[360px]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#121216] to-brand-surface/70 z-0"></div>
              <div className="relative z-10 h-full grid md:grid-cols-2 gap-6 items-center">
                <div className="flex flex-col justify-center h-full gap-4">
                  <span className="glass-panel px-3 py-1 rounded-full font-mono text-[10px] font-bold text-on-surface-variant w-fit uppercase">
                    01 / Kinematic
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white group-hover:text-brand-cyan transition-colors duration-300">
                    Strength Engineering
                  </h3>
                  <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                    Kinematic analysis meets heavy iron. Build structural integrity with biometric-guided concentric and eccentric load precision.
                  </p>
                </div>
                <div className="h-full min-h-[180px] rounded-2xl overflow-hidden relative">
                  <img 
                    alt="Futuristic weight equipment" 
                    className="w-full h-full object-cover mix-blend-lighten opacity-80 group-hover:scale-105 transition-transform duration-700" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsxXLubNbdttWH9uV9ijSdlc1cAF2FInAjmGJlHZka_QdwG5IJG4WZIM-spbXydtnuHXnurPuaQyOiW9lYNMEVxaL2l8mx9KtFZn0lxvKgFhd5VVpP_wVP_6yjaCw6bCNq5k4e89j9lab2Zu3lhYWrJ2kPa3RptiZ4-qduhWHBrvZZK56t0i_f1B0yEhgzMF5BUF5z6oc_74CRSYh3qm9qHT51WrIQKS49mifl-dTZli-mSXpLeGDF2A-cPoqVo8nnz-kB2JFev20"
                  />
                </div>
              </div>
            </div>

            {/* Bento Card 2 - Biometrics (Slim Card) */}
            <div className="md:col-span-4 glass-panel rounded-3xl relative overflow-hidden group min-h-[360px]">
              <img 
                alt="High-tech biometric hardware wrist device" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen group-hover:scale-105 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3OpvnOopzYvS6qlbyFaYkPTDAYZEEVSGWbl1w-_8tug7ldEXNbivuITPk2isAutYeCz3uAe9DzE1B7eJNOg66Vmbkgk1FAUWu-Z8u_gDtQdeLVqtDnbUI3Cjd8mzs4RQ6M_wovdgH7s_lE493wqm4Kc5a52QMOSsYbRd81FrSGELqVwUdbooRMFbPKmZhdmPWv6quKfBuXyd5SpBr9X6S4BgWDj-KZBmMQNdalIpuOX8jWnPlVBD1YoW-j3tFNlY5xCOi5ghpGk4"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 z-10 w-full">
                <span className="glass-panel px-3 py-1 rounded-full font-mono text-[10px] font-bold text-brand-cyan w-fit uppercase mb-3 inline-block">
                  02 / Telemetry
                </span>
                <h3 className="font-display text-2xl font-bold text-white mb-2">Biometrics</h3>
                <div className="h-1 w-12 bg-brand-cyan rounded-full glow-cyan"></div>
              </div>
            </div>

            {/* Bento Card 3 - Hyper-Performance (Full Width Overlay) */}
            <div className="md:col-span-12 glass-panel rounded-3xl p-6 md:p-10 relative overflow-hidden flex items-center min-h-[400px] group">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-violet/20 to-transparent z-0 opacity-60 group-hover:opacity-90 transition-opacity duration-500"></div>
              <div className="relative z-10 w-full grid md:grid-cols-2 gap-8 items-center">
                <div className="order-2 md:order-1 flex flex-col gap-4">
                  <span className="glass-panel px-3 py-1 bg-brand-violet/20 border-brand-violet/40 rounded-full font-mono text-[10px] font-bold text-white w-fit uppercase">
                    Core Elite Tier / 03
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl font-extrabold text-white">
                    Hyper-Performance Optimization
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Cognitive condition synthesis coupled with high-threshold anaerobic intervals. Designed exclusively to construct bulletproof athletic thresholds.
                  </p>
                  <button 
                    onClick={() => onStartOnboarding("Hyper-Performance")}
                    className="glass-panel rounded-full w-14 h-14 flex items-center justify-center hover:bg-brand-cyan/25 hover:border-brand-cyan border-white/20 transition-all cursor-pointer mt-2"
                  >
                    <ArrowRight className="text-white hover:text-brand-cyan w-5 h-5" />
                  </button>
                </div>
                <div className="order-1 md:order-2 h-[260px] md:h-[300px] rounded-2xl overflow-hidden relative">
                  <img 
                    alt="Athlete training with advanced biometric trackers" 
                    className="w-full h-full object-cover mix-blend-screen opacity-75 group-hover:scale-105 transition-transform duration-750" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLGVg-95kWnCfm6a0_bPsjaG3wcT2MZXFF4ennjNnYr2XPlEm4PGbcinOB3D0v2tLl_h3r8NYvj5dfOH4RXhd2AY_2oWY5sZtr8oXfkDdpoMTEv2b6R4lpM4LEzbYYPMum4khiompOZ-qHuJ7OuvUSa-SAYwpVqAdOXMfAHxjA47q47mko4oOPGkTfGUY2_Vgkay45wkhxYAjd8kgxcrnHpo6vQzeSRfzZipA8s0WzSMIrrAljxhfqlmonSZOg-CvzuzSXwHHAHO0"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trainers Section (The Vanguard) */}
      <section id="vanguard" className="py-24 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          
          <div className="flex flex-col gap-6 order-2 md:order-1">
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-tight uppercase">
              The <span className="text-brand-cyan">Vanguard</span>
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
              Engineers of human performance, combining advanced biomechanical science with relentless physical and mental discipline.
            </p>

            <div className="flex flex-col gap-4 mt-4">
              {trainers.map((trainer, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTrainer(index)}
                  className={`glass-panel p-4 rounded-xl flex items-center justify-between text-left hover:bg-white/5 transition-all cursor-pointer border ${
                    activeTrainer === index ? 'border-brand-cyan glow-cyan bg-white/5' : 'border-transparent'
                  }`}
                >
                  <span className="font-sans text-base font-bold text-white">{trainer.name}</span>
                  <span className="font-mono text-[10px] uppercase font-bold text-brand-cyan bg-brand-cyan/10 px-2 py-1 rounded">
                    {trainer.role}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div id="trainer-img-holder" className="relative rounded-3xl overflow-hidden glass-panel group order-1 md:order-2 bg-[#1c1c22]">
            <img 
              alt={trainers[activeTrainer].name} 
              className="w-full h-[520px] object-cover opacity-80 mix-blend-lighten transition-opacity duration-300" 
              src={trainers[activeTrainer].image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent"></div>
          </div>

        </div>
      </section>

      {/* Facilities Section (Nexus Facilities) */}
      <section id="nexus-facilities" className="py-24 px-6 md:px-12 relative z-10 bg-brand-surface/30">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          
          <div className="relative rounded-3xl overflow-hidden glass-panel group bg-[#1c1c22]">
            <img 
              alt={facilities[activeFacility].title} 
              className="w-full h-[520px] object-cover opacity-80 mix-blend-lighten transition-opacity duration-300" 
              src={facilities[activeFacility].image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent"></div>
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-tight uppercase">
              Nexus <span className="text-brand-violet">Facilities</span>
            </h2>
            
            <div className="flex flex-col gap-4 mt-4">
              {facilities.map((fac, index) => (
                <button
                  key={index}
                  onClick={() => setActiveFacility(index)}
                  className={`text-left glass-panel p-6 rounded-2xl border-l-[4px] hover:bg-white/5 transition-all cursor-pointer border ${
                    activeFacility === index 
                      ? 'border-brand-cyan border-l-brand-cyan bg-white/5' 
                      : 'border-transparent border-l-brand-violet/50'
                  }`}
                >
                  <h3 className="font-sans text-lg font-bold text-white mb-1">{fac.title}</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{fac.description}</p>
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Membership Selection Section */}
      <section id="membership" className="py-24 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
              Select <span className="text-brand-cyan">Membership</span>
            </h2>
            <p className="text-on-surface-variant text-sm md:text-base mt-2">Unleash the apex parameters of high-performance physics.</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Interactive Card Presentation Widget (Glass reflective effect) */}
            <div className="lg:col-span-4 flex justify-center sticky top-24 hidden lg:flex">
              <div className="relative group transition-all duration-500 hover:rotate-2 hover:scale-[1.02]">
                <img 
                  alt="Apex Elite luxurious laser-engraved membership keycard" 
                  className="w-full max-w-sm object-contain drop-shadow-[0_0_40px_rgba(0,219,231,0.25)] rounded-2xl" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAm0WNkX7a9imxRCLpHLXyhAuBWVKNrTBJLfhYRkb-MfBBuRydWbo7fKMhCHvU5u0SpHxQIJ24D31RdoZcJZfHHQTXPKzRv4c7g5QR17inS-fKErp_oERV4b_CwM5uhqi3h0UaVJ9C4LrTme7zDrAJSgiUXbkMJWaO3qOXONTiVxiKv4HndT3YIL5xSKXBOPn0Hmzc9r5Kzb1tY768XHcMV2qrHWt65Di0hbcpZrbHhek4WAsklrEqGcmitjNR7sZoX9McwFXUuSUc"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-violet/10 via-transparent to-brand-cyan/20 pointer-events-none rounded-2xl blur-xl opacity-50"></div>
              </div>
            </div>

            {/* Tiers list */}
            <div className="lg:col-span-8 grid md:grid-cols-1 gap-6">
              
              {/* Tier 01: Core */}
              <div className="glass-panel p-8 rounded-3xl flex flex-col justify-between hover:border-white/20 transition-all duration-300">
                <div>
                  <h3 className="font-mono text-xs font-bold text-on-surface-variant uppercase mb-2">Tier 01</h3>
                  <h4 className="font-display text-2xl font-extrabold text-white mb-4">Core</h4>
                  <ul className="text-xs md:text-sm text-on-surface-variant space-y-3 mb-8">
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-cyan w-4 h-4 mt-0.5" /> 
                      <span>Full standard access to high-intensity gym facilities</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-cyan w-4 h-4 mt-0.5" /> 
                      <span>Integrated telemetry and heart rate monitoring</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-cyan w-4 h-4 mt-0.5" /> 
                      <span>Allocated standard joint/concentric analysis</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-cyan w-4 h-4 mt-0.5" /> 
                      <span>App-connected smart locker access</span>
                    </li>
                  </ul>
                </div>
                <button 
                  onClick={() => onStartOnboarding("Strength Engineering")}
                  className="w-full py-3.5 rounded-full border border-white/10 text-white font-mono text-xs font-bold hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Select Core Tier
                </button>
              </div>

              {/* Tier 02: Elite */}
              <div className="glass-panel p-8 rounded-3xl flex flex-col justify-between border-brand-cyan/50 shadow-[0_0_30px_rgba(0,219,231,0.12)] hover:border-brand-cyan transition-all duration-300 relative overflow-hidden bg-brand-surface/20">
                <div className="absolute top-0 right-0 bg-brand-cyan text-brand-dark font-mono text-[9px] font-black uppercase px-4 py-1.5 rounded-bl-xl tracking-wider">
                  Popular
                </div>
                <div>
                  <h3 className="font-mono text-xs font-bold text-brand-cyan uppercase mb-2">Tier 02</h3>
                  <h4 className="font-display text-2xl font-extrabold text-white mb-4">Elite</h4>
                  <ul className="text-xs md:text-sm text-on-surface-variant space-y-3 mb-8">
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-cyan w-4 h-4 mt-0.5" /> 
                      <span className="text-white font-semibold">Everything in Core included</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-cyan w-4 h-4 mt-0.5" /> 
                      <span>Cryotherapy acceleration and infrared thermal access</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-cyan w-4 h-4 mt-0.5" /> 
                      <span>Bimonthly comprehensive kinematic bio-assessments</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-cyan w-4 h-4 mt-0.5" /> 
                      <span>Two dedicated clinical performance sessions per week</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-cyan w-4 h-4 mt-0.5" /> 
                      <span>Priority platform booking protocols</span>
                    </li>
                  </ul>
                </div>
                <button 
                  onClick={() => onStartOnboarding("Hyper-Performance")}
                  className="w-full py-4 rounded-full bg-brand-cyan text-brand-dark font-mono text-xs font-bold hover:bg-white hover:shadow-[0_0_20px_rgba(0,219,231,0.6)] transition-all cursor-pointer"
                >
                  Select Elite Tier
                </button>
              </div>

              {/* Tier 03: Apex */}
              <div className="glass-panel p-8 rounded-3xl flex flex-col justify-between hover:border-brand-violet/50 transition-all duration-300">
                <div>
                  <h3 className="font-mono text-xs font-bold text-brand-violet uppercase mb-2">Tier 03</h3>
                  <h4 className="font-display text-2xl font-extrabold text-white mb-4">Apex</h4>
                  <ul className="text-xs md:text-sm text-on-surface-variant space-y-3 mb-8">
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-violet w-4 h-4 mt-0.5" /> 
                      <span>Biomechanical kinematics engineer alignment mapping</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-violet w-4 h-4 mt-0.5" /> 
                      <span>Infinite cryotherapy and thermal suite access privileges</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-violet w-4 h-4 mt-0.5" /> 
                      <span>Instant first-priority sensory isolation Neural pod access</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-violet w-4 h-4 mt-0.5" /> 
                      <span>Telemetry dietetics and cellular recovery minerals</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="text-brand-violet w-4 h-4 mt-0.5" /> 
                      <span>24/7 autonomic bio-concierge tracking line</span>
                    </li>
                  </ul>
                </div>
                <button 
                  onClick={() => onStartOnboarding("Neural/Metabolic Acceleration")}
                  className="w-full py-3.5 rounded-full border border-brand-violet/40 text-brand-violet font-mono text-xs font-bold hover:bg-brand-violet/10 transition-colors cursor-pointer"
                >
                  Select Apex Tier
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Recovery Lab (Regenerate) */}
      <section className="py-24 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto glass-panel rounded-[3rem] overflow-hidden grid md:grid-cols-2">
          <div className="p-8 md:p-14 flex flex-col justify-center gap-6">
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-tight uppercase">
              Regenerate
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
              Breakdown is only half the equation. Our futuristic wellness facilities utilize cryotherapy, hyperbaric chambers, and targeted infrared spectrums to accelerate cellular repair.
            </p>
            <ul className="space-y-4 font-mono text-[11px] font-bold tracking-wider text-white uppercase mt-4">
              <li className="flex items-center gap-3">
                <span className="bg-brand-cyan/20 p-2 rounded-full">
                  <Thermometer className="text-brand-cyan w-4 h-4" />
                </span>
                Sub-Zero Cryotherapy
              </li>
              <li className="flex items-center gap-3">
                <span className="bg-brand-violet/20 p-2 rounded-full">
                  <Cpu className="text-brand-violet w-4 h-4" />
                </span>
                Infrared Light Therapy
              </li>
              <li className="flex items-center gap-3">
                <span className="bg-brand-cyan/20 p-2 rounded-full">
                  <Droplet className="text-brand-cyan w-4 h-4" />
                </span>
                Cellular Hydration
              </li>
            </ul>
          </div>
          <div className="relative min-h-[360px] md:min-h-[460px]">
            <img 
              alt="Luxury Recovery Lab Biohacking Room" 
              className="absolute inset-0 w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPeo5z0spxL7cwnS1derFrUg77w1OHjT_x3ifE30lqYP2CIJ3N3jFVpnWaffMbrG6_ItDXOrvCjA9GOGJQ-VuB_3QQykQrv7ErkwW02A0YNCvqVnrvm-YlFjqluzY_Akfx5FnJ_2cmBP5Jwpmhed2njXCGUAwgMQc3KCddCv_0WBmtoanJCrOe2lBk8NT_wqixDsqH70lxjxD-cjfnrr6DOa80HcDhpIGswNLrlU3-d56gHd0GYPXwNlLD30-WB_0ftpdpeIQBjeI"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent md:hidden"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-transparent to-transparent hidden md:block"></div>
          </div>
        </div>
      </section>

      {/* Onboarding Trigger Sign Up Form */}
      <section className="py-24 px-6 md:px-12 relative z-10-form">
        <div className="max-w-7xl mx-auto glass-panel rounded-[3rem] overflow-hidden grid md:grid-cols-2">
          
          <div className="p-8 md:p-14 flex flex-col justify-center bg-brand-surface/20">
            <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-2 w-fit mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-cyan glow-cyan animate-pulse"></span>
              <span className="font-mono text-[9px] font-bold text-brand-cyan uppercase tracking-widest">System Status: Ready for Onboarding</span>
            </div>
            <h2 className="font-display text-4xl font-extrabold text-white tracking-tight uppercase mb-4">
              Initiate <span className="text-brand-cyan">Evolution</span>
            </h2>
            <p className="text-on-surface-variant text-sm md:text-base leading-relaxed mb-6">
              Your journey to peak biological performance begins here. Secure your place in the next cohort of elite athletes and gain access to our custom Gemini assessment report.
            </p>
            <div className="flex items-center gap-3 text-brand-cyan font-mono text-[10px] uppercase font-bold tracking-wider">
              <ShieldCheck className="w-5 h-5 text-brand-cyan" />
              <span>Encrypted Biometric Data Handling</span>
            </div>
          </div>

          <div id="enrollment-form-container" className="p-8 md:p-14 bg-brand-surface/40">
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] uppercase font-bold tracking-wider text-on-surface-variant ml-1">
                  Full Name
                </label>
                <input 
                  type="text" 
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                  placeholder="e.g. Jaxen Vance" 
                  className="bg-brand-dark/80 border border-white/10 rounded-xl p-4 text-white placeholder-white/30 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan outline-none transition-all text-sm"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] uppercase font-bold tracking-wider text-on-surface-variant ml-1">
                  Email (Biometric ID)
                </label>
                <input 
                  type="email" 
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  required
                  placeholder="id@apexperformance.uk" 
                  className="bg-brand-dark/80 border border-white/10 rounded-xl p-4 text-white placeholder-white/30 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan outline-none transition-all text-sm"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] uppercase font-bold tracking-wider text-on-surface-variant ml-1">
                  Fitness Protocol
                </label>
                <select 
                  value={formProtocol}
                  onChange={(e) => setFormProtocol(e.target.value)}
                  className="bg-brand-dark/80 border border-white/10 rounded-xl p-4 text-white focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan outline-none transition-all text-sm appearance-none cursor-pointer"
                >
                  <option value="Strength Engineering">Strength Engineering</option>
                  <option value="Hyper-Performance">Hyper-Performance</option>
                  <option value="Neural/Metabolic Acceleration">Neural / Metabolic Acceleration</option>
                </select>
              </div>

              <button 
                id="submit-form-btn"
                type="submit" 
                className="mt-4 bg-brand-cyan text-brand-dark font-mono text-xs font-bold py-4 rounded-full hover:shadow-[0_0_20px_rgba(0,219,231,0.6)] hover:bg-white transition-all cursor-pointer text-center uppercase tracking-widest"
              >
                Join the Elite
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer Location Block */}
      <footer className="py-20 px-6 md:px-12 relative z-10 border-t border-white/10 mt-12 bg-brand-dark">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8">
          
          <div className="md:col-span-12 mb-6">
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
              Contact & <span className="text-brand-cyan">Locations</span>
            </h2>
          </div>

          <div className="md:col-span-4 glass-panel p-8 rounded-3xl flex flex-col gap-4">
            <div className="flex items-center gap-3 text-brand-cyan">
              <MapPin className="w-5 h-5" />
              <h3 className="font-mono text-xs uppercase font-bold text-white tracking-wider">Headquarters</h3>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              22 Bishopsgate, London<br/>EC2N 4BQ, United Kingdom
            </p>
            <div className="mt-4 flex items-center gap-3 text-brand-cyan">
              <Mail className="w-4 h-4" />
              <a href="mailto:elite@apexperformance.uk" className="text-xs text-white hover:text-brand-cyan transition-colors font-mono">
                elite@apexperformance.uk
              </a>
            </div>
          </div>

          <div className="md:col-span-4 glass-panel p-8 rounded-3xl flex flex-col gap-4">
            <div className="flex items-center gap-3 text-brand-violet">
              <Clock className="w-5 h-5" />
              <h3 className="font-mono text-xs uppercase font-bold text-white tracking-wider">Operational Hours</h3>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Mon - Fri</span>
                <span className="text-white font-mono">05:00 - 23:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Sat - Sun</span>
                <span className="text-white font-mono">07:00 - 21:00</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 glass-panel p-8 rounded-3xl flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-mono text-xs uppercase font-bold text-white tracking-wider mb-2">Connect</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">Join our digital ecosystem for exclusive luxury protocols.</p>
            </div>
            <a 
              href="#" 
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-cyan/20 hover:border-brand-cyan transition-all w-fit p-3"
            >
              <Instagram className="w-5 h-5 text-white" />
            </a>
          </div>

          {/* Legal and credits alignment block */}
          <div className="md:col-span-12 border-t border-white/5 pt-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-on-surface-variant">
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-xl text-brand-cyan">APEX</span>
              <span className="font-mono text-[10px] ml-4 text-white/40">© 2026 APEX Performance Luxe. All Rights Reserved.</span>
            </div>
            <div className="flex gap-6 font-mono text-[10px] tracking-wider uppercase">
              <a href="#" className="hover:text-brand-cyan transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-brand-cyan transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-brand-cyan transition-colors">Careers</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
