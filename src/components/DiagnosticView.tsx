import { useState, useEffect, FormEvent } from "react";
import { 
  Heart, 
  Moon, 
  Activity, 
  RefreshCw, 
  Printer, 
  ArrowLeft, 
  ChevronRight, 
  ShieldAlert, 
  Bookmark, 
  TrendingDown, 
  Zap, 
  Eye, 
  Lock,
  Thermometer
} from "lucide-react";
import { UserProfile, ApexProtocolResult } from "../types";

interface DiagnosticViewProps {
  initialProtocol?: string;
  onExit: () => void;
}

export default function DiagnosticView({ initialProtocol = "Strength Engineering", onExit }: DiagnosticViewProps) {
  // Onboarding parameters
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState(28);
  const [weight, setWeight] = useState(72); // in kg
  const [restingBpm, setRestingBpm] = useState(62);
  const [sleepHours, setSleepHours] = useState(7.5);
  const [gender, setGender] = useState("X-Chromosome (Female Variant)");
  const [protocol, setProtocol] = useState(initialProtocol);
  const [goal, setGoal] = useState("Accelerate absolute isometric force limits & cellular repair rate");

  // Loading and result states
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<ApexProtocolResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const loadingSteps = [
    "Establishing encrypted connection to APEX Core Diagnostics...",
    "Calibrating kinematic coefficient arrays against weight-to-age matrices...",
    "Computing metabolic tone indexing from resting BPM parameters...",
    "Scanning neural load factors and sleep efficiency ratios...",
    "Synthesizing optimal Far-infrared light & cold-shock algorithms...",
    "Assembling customized athletic and physical performance protocols..."
  ];

  // Progression of diagnostic steps
  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev >= loadingSteps.length - 1) {
          return prev;
        }
        return prev + 1;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isLoading]);

  // Qualitative diagnostics for the sliders
  const getBpmFeedback = (bpm: number) => {
    if (bpm < 50) return { label: "Athletic Vagotonia (Elite vagal tone)", color: "text-[#00dbe7]" };
    if (bpm <= 62) return { label: "Highly Adapted (Optimized cardiovascular sync)", color: "text-[#00dbe7]/80" };
    if (bpm <= 72) return { label: "Autonomic Balance (Typical baseline)", color: "text-white/60" };
    return { label: "Elevated Sympathetic Tone (High neuro-tension)", color: "text-orange-400" };
  };

  const getSleepFeedback = (hours: number) => {
    if (hours < 6) return { label: "Accumulated Neuro-Debt (Light REM compression)", color: "text-red-400" };
    if (hours < 7.5) return { label: "Sub-optimal Synthesis (Accelerated cell-stress)", color: "text-orange-400" };
    if (hours <= 9) return { label: "Autonomic Homeostasis (Aligned cellular healing)", color: "text-[#00dbe7]" };
    return { label: "Hyper-saturated Sopor (Hypo-metabolic overshoot)", color: "text-white/60" };
  };

  const engageAssessment = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      setErrorMsg("Enrollment requires a valid Name and Email identifier.");
      return;
    }

    setIsLoading(true);
    setLoadingStep(0);
    setErrorMsg("");

    try {
      const response = await fetch("/api/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          age,
          weight,
          restingBpm,
          sleepHours,
          gender,
          protocol,
          goal
        })
      });

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "Computational assessment rejected by APEX mainframe.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Failed to retrieve biological metrics. Check server logs.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const resetDiagnostic = () => {
    setResult(null);
    setErrorMsg("");
  };

  // If loading, display highly visual, cinematic spinning processing portal
  if (isLoading) {
    return (
      <div className="min-h-screen bg-brand-dark text-white font-sans flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-surface/40 to-brand-dark z-0"></div>
        
        {/* Glowing concentric scanning rings */}
        <div className="relative z-10 flex flex-col items-center max-w-lg text-center gap-8">
          <div className="relative w-40 h-40 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-4 border-dashed border-brand-cyan/20 animate-[spin_12s_linear_infinite]"></div>
            <div className="absolute inset-2 rounded-full border border-brand-violet/30 animate-[spin_6s_linear_infinite_reverse]"></div>
            <div className="absolute inset-4 rounded-full border-2 border-brand-cyan/50 animate-[pulse_2s_ease-in-out_infinite]"></div>
            <Activity className="w-12 h-12 text-[#00dbe7] animate-pulse" />
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#00dbe7] font-bold">Mainframe Diagnostic Pipeline</span>
            <h2 className="font-display text-2xl font-black tracking-tight uppercase">ENGAGING MOLECULAR ASSESSMENT</h2>
          </div>

          <div className="glass-panel p-6 rounded-2xl w-full border-white/10 relative">
            <div className="absolute top-2 right-3 font-mono text-[8px] text-white/30">SECURE SHELL v2</div>
            <p className="font-mono text-xs text-[#00dbe7] text-left leading-relaxed">
              <span className="text-white/40 font-bold mr-2">&gt;</span> 
              {loadingSteps[loadingStep]}
            </p>
          </div>

          <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-brand-cyan to-brand-violet h-full transition-all duration-1000 ease-out"
              style={{ width: `${((loadingStep + 1) / loadingSteps.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    );
  }

  // If result calculated successfully, render the spectacular APEX Coherence Protocol Board!
  if (result) {
    const bpmDiagnostics = getBpmFeedback(restingBpm);
    const sleepDiagnostics = getSleepFeedback(sleepHours);

    return (
      <div className="min-h-screen bg-[#070709] text-white font-sans p-6 md:p-12 relative print:bg-white print:text-black">
        
        {/* Background ambient lighting */}
        <div className="ambient-orb bg-brand-cyan w-[600px] h-[600px] top-0 left-[-20%] opacity-15 print:hidden"></div>
        <div className="ambient-orb bg-brand-violet w-[500px] h-[500px] bottom-0 right-[-10%] opacity-15 print:hidden"></div>

        {/* Global Toolbar */}
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 mb-10 pb-6 border-b border-white/10 print:hidden relative z-10">
          <button 
            onClick={resetDiagnostic}
            className="flex items-center gap-2 font-mono text-xs text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Reset / Adapt Settings
          </button>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={handlePrint}
              className="bg-white/5 border border-white/10 text-white font-mono text-xs font-bold px-5 py-2.5 rounded-full hover:bg-white/10 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Print Sheet
            </button>
            <button 
              onClick={onExit}
              className="bg-brand-cyan text-brand-dark font-mono text-xs font-bold px-6 py-2.5 rounded-full hover:shadow-[0_0_20px_rgba(0,219,231,0.5)] hover:bg-white transition-colors flex items-center gap-2 cursor-pointer"
            >
              Exit Lab Panel <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PRINT PORTRAIT COVER SHEET DETAILS */}
        <div className="hidden print:block mb-8 border-b-2 border-black pb-6">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tighter">APEX Performance</h1>
              <p className="text-sm font-mono uppercase tracking-widest text-gray-500">Elite Biometric Core Alignment Protocol</p>
            </div>
            <div className="text-right font-mono text-[10px] text-gray-400">
              <p>ENROLLMENT ID: APX-{Math.floor(Math.random() * 90000) + 10000}</p>
              <p>DATE GENERATED: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Dashboard Grid Container */}
        <main className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 relative z-10 print:block">
          
          {/* Header Module: Radial score & Core status parameters */}
          <div className="lg:col-span-12 glass-panel p-6 md:p-8 rounded-[2rem] border-white/10 grid md:grid-cols-12 gap-8 items-center bg-brand-surface/30 print:border-none print:bg-transparent print:p-0">
            
            <div className="md:col-span-4 flex flex-col items-center justify-center text-center relative py-4">
              {/* Giant high-tech animated radial circle indicator */}
              <div className="relative w-44 h-44 flex items-center justify-center">
                <svg className="absolute w-full h-full transform -rotate-90">
                  <circle 
                    cx="88" cy="88" r="76" 
                    className="stroke-white/5 fill-none" 
                    strokeWidth="10" 
                  />
                  <circle 
                    cx="88" cy="88" r="76" 
                    className="stroke-brand-cyan fill-none print:stroke-black" 
                    strokeWidth="10" 
                    strokeDasharray={2 * Math.PI * 76}
                    strokeDashoffset={2 * Math.PI * 76 * (1 - result.overallScore / 100)}
                    strokeLinecap="round"
                    style={{ transition: "stroke-dashoffset 2s ease" }}
                  />
                </svg>
                <div className="flex flex-col items-center">
                  <span className="font-display text-5xl font-black tracking-tighter text-white print:text-black">
                    {result.overallScore}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#00dbe7] print:text-black font-bold">
                    Apex Index
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-8 flex flex-col gap-4 text-center md:text-left">
              <div className="flex flex-wrap gap-2 items-center justify-center md:justify-start">
                <span className="bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/25 font-mono text-[10px] font-black uppercase px-3 py-1 rounded">
                  System Authorized
                </span>
                <span className="bg-brand-violet/20 text-white font-mono text-[10px] uppercase font-bold px-3 py-1 rounded">
                  Molecular Enrollment
                </span>
              </div>

              <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white leading-none print:text-black uppercase">
                {result.statusTitle}
              </h2>

              <p className="text-on-surface-variant text-sm max-w-2xl leading-relaxed print:text-gray-700">
                Performance bio-analytics synthesized for <span className="text-white font-bold print:text-black">{name}</span> (<span className="font-mono italic text-[#00dbe7] print:text-black">{email}</span>). Active physiological metrics analyzed inside the APEX High-Performance lab.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2 pt-4 border-t border-white/5 print:border-gray-200">
                <div>
                  <h4 className="font-mono text-[10px] uppercase font-bold text-on-surface-variant">Selected Protocol</h4>
                  <p className="text-xs font-semibold text-white print:text-black mt-0.5">{protocol}</p>
                </div>
                <div>
                  <h4 className="font-mono text-[10px] uppercase font-bold text-on-surface-variant">Biological Age</h4>
                  <p className="text-xs font-semibold text-brand-cyan print:text-black mt-0.5 flex items-center gap-1">
                    <TrendingDown className="w-3.5 h-3.5" /> {result.bioAgeOffset} younger
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[10px] uppercase font-bold text-on-surface-variant">Resting Heartbeat</h4>
                  <p className="text-xs font-semibold text-white print:text-black mt-0.5">{restingBpm} BPM</p>
                </div>
                <div>
                  <h4 className="font-mono text-[10px] uppercase font-bold text-on-surface-variant">Sub-cellular Sleep</h4>
                  <p className="text-xs font-semibold text-white print:text-black mt-0.5">{sleepHours} Hours</p>
                </div>
              </div>

            </div>

          </div>

          {/* Tri-Segment Diagnostics Grid */}
          <div className="lg:col-span-12 grid md:grid-cols-3 gap-6 print:grid-cols-1 print:gap-4 print:mt-6">
            {result.segments.map((segment) => {
              const iconMap = {
                kinematic: <Activity className="w-5 h-5 text-[#00dbe7]" />,
                metabolic: <Heart className="w-5 h-5 text-[#00dbe7]" />,
                neural: <Moon className="w-5 h-5 text-[#00dbe7]" />
              };

              return (
                <div 
                  key={segment.key}
                  className="glass-panel p-6 rounded-2xl border-white/10 hover:border-white/20 transition-all flex flex-col gap-4 bg-brand-surface/20 print:border hover:transform-none"
                >
                  <div className="flex justify-between items-center pb-3 border-b border-white/5 print:border-gray-200">
                    <div className="flex items-center gap-2.5">
                      <div className="bg-brand-cyan/10 p-2 rounded-full">
                        {iconMap[segment.key] || <Activity className="w-5 h-5" />}
                      </div>
                      <h3 className="font-sans text-sm font-bold text-white print:text-black">{segment.name}</h3>
                    </div>
                    <span className="font-mono text-sm font-bold text-brand-cyan print:text-black">{segment.score}/100</span>
                  </div>

                  <p className="text-xs text-on-surface-variant leading-relaxed print:text-gray-700 min-h-[48px]">
                    {segment.description}
                  </p>

                  <ul className="space-y-2 mt-2">
                    {segment.details.map((bullet, index) => (
                      <li key={index} className="flex items-start gap-2 text-[10px] text-white/80 print:text-gray-700 leading-snug">
                        <span className="text-brand-cyan text-xs mt-0.5 print:text-black">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* High-Performance Training Schedule & Bespoke Exercises */}
          <div className="lg:col-span-8 glass-panel p-6 md:p-8 rounded-[2rem] border-white/10 bg-brand-surface/10 print:border-none print:p-0 print:mt-8">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/5 print:border-gray-300">
              <div className="flex items-center gap-2">
                <Zap className="text-brand-cyan w-5 h-5" />
                <h3 className="font-display text-lg font-bold text-white print:text-black uppercase">
                  Kinematic Training Schedule
                </h3>
              </div>
              <span className="font-mono text-[10px] font-bold text-brand-cyan uppercase bg-brand-cyan/15 px-3 py-1 rounded">
                {result.kinematicProtocol.workoutsPerWeek} Sessions / Week
              </span>
            </div>

            <div className="mb-6">
              <h4 className="font-mono text-xs uppercase font-bold text-[#00dbe7] print:text-black mb-2">Focus Orientation</h4>
              <p className="font-sans text-sm text-white font-bold uppercase tracking-tight print:text-black">
                {result.kinematicProtocol.focusName}
              </p>
            </div>

            {/* Preparation drills */}
            <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/5 print:border print:bg-gray-50">
              <h5 className="font-mono text-[10px] uppercase font-black text-white/50 print:text-gray-500 mb-2 tracking-wider">
                Neuromuscular Warmup & Prep Guidelines
              </h5>
              <ul className="text-xs text-on-surface-variant space-y-2.5">
                {result.kinematicProtocol.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-brand-cyan text-xs font-bold leading-none mt-0.5">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Exercises table */}
            <div className="space-y-4">
              <h5 className="font-mono text-[10px] uppercase font-black text-brand-cyan tracking-wider">
                Custom Prescription Sequences
              </h5>

              <div className="flex flex-col gap-3">
                {result.kinematicProtocol.exercises.map((ex, index) => (
                  <div 
                    key={index}
                    className="p-4 rounded-xl bg-brand-dark/40 border border-white/5 hover:border-white/10 transition-colors flex flex-col sm:flex-row justify-between gap-4 print:border"
                  >
                    <div className="flex flex-col gap-1 max-w-md">
                      <span className="font-mono text-[10px] font-bold text-brand-cyan print:text-black">SEQ-0{index+1}</span>
                      <h6 className="font-sans text-sm font-semibold text-white print:text-black">{ex.name}</h6>
                      <p className="text-xs text-on-surface-variant print:text-gray-700">{ex.details}</p>
                    </div>
                    <div className="sm:text-right flex flex-col justify-center min-w-[140px]">
                      <span className="font-mono text-xs text-white uppercase font-bold print:text-black">{ex.sets}</span>
                      <span className="text-[10px] text-white/40 uppercase font-mono tracking-wider mt-0.5">Biometric Tempo</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Regenerate: Bioengineered Recovery Plan */}
          <div className="lg:col-span-4 flex flex-col gap-6 print:mt-6">
            
            {/* Recovery block */}
            <div className="glass-panel p-6 md:p-8 rounded-[2rem] border-white/10 bg-brand-surface/20 print:border-none print:p-0">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/5 print:border-gray-300">
                <Thermometer className="text-[#00dbe7] w-5 h-5" />
                <h3 className="font-display text-base font-bold text-white print:text-black uppercase">
                  Engineered Recovery
                </h3>
              </div>

              <div className="space-y-4 mb-6">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5 print:border">
                  <h4 className="font-mono text-[10px] uppercase font-bold text-white/50 print:text-gray-500 mb-1">
                    Cryotherapy Allocation
                  </h4>
                  <p className="font-mono text-xs text-brand-cyan print:text-black font-semibold">
                    {result.engineeredRecovery.cryotherapyMinutes}
                  </p>
                </div>

                <div className="bg-white/5 p-4 rounded-xl border border-white/5 print:border">
                  <h4 className="font-mono text-[10px] uppercase font-bold text-white/50 print:text-gray-500 mb-1">
                    Infrared Resonance
                  </h4>
                  <p className="font-mono text-xs text-[#00dbe7] print:text-black font-semibold">
                    {result.engineeredRecovery.infraredFrequency}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[10px] uppercase font-bold text-brand-cyan mb-2">Cellular Hydration & Micronutrients</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed mb-6 print:text-gray-700">
                  {result.engineeredRecovery.nutritionSummary}
                </p>

                <h4 className="font-mono text-[10px] uppercase font-bold text-white/50 mb-3 tracking-wider">Active Biohacking Rules</h4>
                <ul className="text-xs text-white/90 space-y-3.5 print:text-gray-700">
                  {result.engineeredRecovery.keyGuidelines.map((rule, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span className="text-brand-violet font-bold text-sm mt-0.5">•</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Micro QR / Authenticity badge */}
            <div className="glass-panel p-6 rounded-2xl border-white/10 bg-brand-surface/40 flex items-center gap-4 print:hidden">
              <div className="bg-brand-cyan/10 p-3 rounded-full">
                <ShieldAlert className="text-brand-cyan w-6 h-6" />
              </div>
              <div className="flex flex-col gap-0.5">
                <h4 className="font-sans text-xs font-bold text-white">Authentic Diagnostic</h4>
                <p className="text-[10px] text-white/40 leading-relaxed">Generated via deep neural diagnostic pipelines. Authorized for exclusive athletic coaching.</p>
              </div>
            </div>

          </div>

          {/* PRINT-ONLY LEGAL / FOOTER SECTION */}
          <div className="hidden print:block mt-12 border-t border-gray-300 pt-6 text-[10px] text-gray-500 text-center">
            <p>© 2026 APEX Performance Luxe, 22 Bishopsgate, London. Core biological algorithms compiled with Gemini AI engines.</p>
            <p className="mt-1 font-mono">Confidentiality level: Top Secret. For institutional elite athletes and cohort access only.</p>
          </div>

        </main>
      </div>
    );
  }

  // Enrollment configuration slider dashboard inputs
  const bpmDetails = getBpmFeedback(restingBpm);
  const sleepDetails = getSleepFeedback(sleepHours);

  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans p-6 md:p-12 relative overflow-x-hidden">
      
      {/* Visual background lights */}
      <div className="ambient-orb bg-brand-cyan w-[600px] h-[600px] top-[-5%] left-[-15%] opacity-15"></div>
      <div className="ambient-orb bg-brand-violet w-[500px] h-[500px] bottom-[15%] right-[-10%] opacity-20"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Entrance navigation headers */}
        <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/10">
          <button 
            id="back-home-btn"
            onClick={onExit}
            className="flex items-center gap-2 font-mono text-xs text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Exit Diagnostic Lab
          </button>
          
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan glow-cyan animate-pulse"></span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#00dbe7] font-bold">Lab Module v2.4</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Main enrollment form */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h1 className="font-display text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">Onboarding <span className="text-brand-cyan">Lab</span></h1>
              <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                Provide your core biological constraints below. The APEX core computational algorithms analyze telemetry factors to build your custom high-performance matrix.
              </p>
            </div>

            {errorMsg && (
              <div className="bg-red-950/40 border border-red-500/30 p-4 rounded-xl text-red-300 text-xs flex gap-3 items-center">
                <ShieldAlert className="w-5 h-5 text-red-400 shrink-0" />
                <p>{errorMsg}</p>
              </div>
            )}

            <form onSubmit={engageAssessment} className="flex flex-col gap-6">
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-wider text-on-surface-variant ml-1">
                    Athlete Identifier (Full Name)
                  </label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="e.g. Eleni Vance" 
                    className="bg-brand-surface border border-white/10 rounded-xl p-4 text-white focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan outline-none transition-all text-sm"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-wider text-on-surface-variant ml-1">
                    Secure Communications (Email)
                  </label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="id@performance.org" 
                    className="bg-brand-surface border border-white/10 rounded-xl p-4 text-white focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan outline-none transition-all text-sm"
                  />
                </div>
              </div>

              <div className="h-px bg-white/10 my-2"></div>

              {/* Slider variables */}
              <div className="space-y-6">
                
                {/* Age Slider */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs ml-1">
                    <span className="font-mono uppercase font-bold text-on-surface-variant">Chronological Age</span>
                    <span className="text-white font-bold">{age} Years</span>
                  </div>
                  <input 
                    type="range" 
                    min="18" 
                    max="80" 
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full accent-brand-cyan h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Weight Slider */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs ml-1">
                    <span className="font-mono uppercase font-bold text-on-surface-variant">Biological Mass</span>
                    <span className="text-white font-bold">{weight} KG / {Math.round(weight * 2.20462)} LBS</span>
                  </div>
                  <input 
                    type="range" 
                    min="45" 
                    max="140" 
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className="w-full accent-brand-cyan h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Resting Heartbeat Slider (Highly responsive indicator feedback) */}
                <div className="flex flex-col gap-2 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-mono uppercase font-bold text-on-surface-variant flex items-center gap-1.5">
                      <Heart className="w-4 h-4 text-brand-cyan" /> Resting BPM
                    </span>
                    <span className="text-white font-bold text-sm bg-brand-cyan/15 text-brand-cyan px-2.5 py-0.5 rounded">
                      {restingBpm} BPM
                    </span>
                  </div>
                  <input 
                    type="range" 
                    min="40" 
                    max="100" 
                    value={restingBpm}
                    onChange={(e) => setRestingBpm(Number(e.target.value))}
                    className="w-full accent-brand-cyan h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer my-2"
                  />
                  <div className="flex justify-between items-center text-[10px] font-mono uppercase mt-1">
                    <span className="text-white/40">Autonomic Sync State</span>
                    <span className={`${bpmDetails.color} font-bold`}>{bpmDetails.label}</span>
                  </div>
                </div>

                {/* Sleep Hours Slider */}
                <div className="flex flex-col gap-2 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-mono uppercase font-bold text-on-surface-variant flex items-center gap-1.5">
                      <Moon className="w-4 h-4 text-brand-violet" /> Core Rest Cycle
                    </span>
                    <span className="text-white font-bold text-sm bg-brand-violet/20 text-brand-violet px-2.5 py-0.5 rounded">
                      {sleepHours} Hours
                    </span>
                  </div>
                  <input 
                    type="range" 
                    min="4" 
                    max="12" 
                    step="0.5"
                    value={sleepHours}
                    onChange={(e) => setSleepHours(Number(e.target.value))}
                    className="w-full accent-brand-cyan h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer my-2"
                  />
                  <div className="flex justify-between items-center text-[10px] font-mono uppercase mt-1">
                    <span className="text-white/40">Circadian Feedback</span>
                    <span className={`${sleepDetails.color} font-bold`}>{sleepDetails.label}</span>
                  </div>
                </div>

                {/* Biological Variant Dropdown */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[10px] uppercase font-bold tracking-wider text-on-surface-variant ml-1">
                      Biological Profile Variant
                    </label>
                    <select 
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="bg-brand-surface border border-white/10 rounded-xl p-4 text-white focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan outline-none transition-all text-sm appearance-none cursor-pointer"
                    >
                      <option value="X-Chromosome (Female Variant)">X-Chromosome (Female Option)</option>
                      <option value="Y-Chromosome (Male Variant)">Y-Chromosome (Male Option)</option>
                      <option value="Non-Binary Chromosome Config">Non-Binary / Hybrid Config</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[10px] uppercase font-bold tracking-wider text-on-surface-variant ml-1">
                      Enforcement Protocol
                    </label>
                    <select 
                      value={protocol}
                      onChange={(e) => setProtocol(e.target.value)}
                      className="bg-brand-surface border border-white/10 rounded-xl p-4 text-white focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan outline-none transition-all text-sm appearance-none cursor-pointer"
                    >
                      <option value="Strength Engineering">Strength Engineering (Kinematic)</option>
                      <option value="Hyper-Performance">Hyper-Performance (Metabolic)</option>
                      <option value="Neural/Metabolic Acceleration">Neural / Metabolic Acceleration</option>
                    </select>
                  </div>
                </div>

                {/* Custom Goal */}
                <div className="flex flex-col gap-2">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-wider text-on-surface-variant ml-1">
                    Target Physio-Cultural Goal
                  </label>
                  <input 
                    type="text" 
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    required
                    placeholder="e.g. Optimize lateral concentric power, boost oxygenated retention thresholds" 
                    className="bg-brand-surface border border-white/10 rounded-xl p-4 text-white focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan outline-none transition-all text-sm"
                  />
                </div>

              </div>

              <button 
                id="submit-diagnostic-btn"
                type="submit"
                className="mt-6 bg-brand-cyan text-brand-dark font-mono text-xs font-bold py-4 rounded-full hover:shadow-[0_0_30px_rgba(0,219,231,0.70)] hover:bg-white transition-all cursor-pointer uppercase tracking-widest text-center"
              >
                ENGAGE COMPUTATIONAL ASSESSMENT
              </button>

            </form>
          </div>

          {/* Right sidebar listing telemetry specifications and status logs */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            <div className="glass-panel p-6 rounded-3xl border-white/10 bg-brand-surface/20 flex flex-col gap-4">
              <div className="flex items-center gap-2 pb-3 border-b border-white/5">
                <Bookmark className="text-brand-cyan w-4 h-4" />
                <h3 className="font-mono text-[10px] uppercase font-bold text-white tracking-wider">APEX Safe-Vault</h3>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Biometric markers are loaded exclusively into server-side volatile memory. The APEX algorithm does not cache or persist molecular parameters except post-analysis.
              </p>
              <div className="flex items-center gap-2.5 text-brand-cyan font-mono text-[9px] uppercase font-bold mt-2">
                <Lock className="w-4 h-4 text-brand-cyan" /> Secure AES-256 System
              </div>
            </div>

            <div className="glass-panel p-6 rounded-3xl border-white/10 bg-brand-surface/40 flex flex-col gap-4 relative overflow-hidden min-h-[220px]">
              <div className="absolute top-2 right-3 font-mono text-[8px] text-white/20 uppercase tracking-widest select-none">Live Telemetry</div>
              <div className="pb-3 border-b border-white/5 flex items-center gap-2">
                <Activity className="text-brand-violet w-4 h-4 animate-pulse" />
                <h3 className="font-mono text-[10px] uppercase font-bold text-white tracking-wider">Interface Console</h3>
              </div>

              <div className="flex flex-col gap-2 font-mono text-[10px] text-white/50 space-y-1">
                <p className="text-green-400">&gt; COMPILER SYNC OK</p>
                <p>&gt; LATERAL MASS: {weight} KG</p>
                <p>&gt; METABOLIC BPM RATE: {restingBpm}</p>
                <p>&gt; RECOVERY CAP: {sleepHours} Hrs</p>
                <p className={restingBpm > 72 ? "text-orange-400" : "text-brand-cyan"}>
                  &gt; AUTONOMIC STATE: {restingBpm > 72 ? "STRESSED" : "OPTIMAL"}
                </p>
              </div>

              <div className="absolute bottom-4 right-4 flex items-center gap-1 opacity-70">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-ping"></span>
                <span className="font-mono text-[8px] text-green-400 font-bold uppercase select-none">ONLINE</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
