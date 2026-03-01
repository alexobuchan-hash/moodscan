import React, { useState, useEffect, useRef, RefObject } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  Heart, 
  Home, 
  Smile, 
  ShoppingBag, 
  User, 
  HelpCircle, 
  Settings, 
  Zap, 
  Image as ImageIcon, 
  Camera, 
  RefreshCw, 
  X,
  Bell,
  ShoppingCart,
  Sun
} from 'lucide-react';
import { Mood, PRODUCTS, MOOD_CONFIGS } from './types';
import { analyzeMoodFromImage } from './services/geminiService';

// --- Components ---

const ScannerScreen = ({ 
  onScan, 
  videoRef 
}: { 
  onScan: () => void, 
  videoRef: RefObject<HTMLVideoElement | null> 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="flex flex-col h-screen bg-bg-scanner"
    >
      <header className="flex items-center justify-between p-4">
        <button className="p-2 rounded-full bg-white/5 backdrop-blur-md">
          <HelpCircle size={24} />
        </button>
        <h2 className="text-lg font-bold">Mood Scanner V2</h2>
        <button className="p-2 rounded-full bg-white/5 backdrop-blur-md">
          <Settings size={24} />
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-between py-8 px-6">
        <div className="text-center">
          <h4 className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">Scanning Emotion</h4>
          <h3 className="text-3xl font-bold tracking-tight">Looking for a vibe...</h3>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-primary/40 to-yellow-400/40 blur-2xl opacity-60 animate-pulse"></div>
          <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full border-2 border-primary/50 overflow-hidden bg-zinc-900 flex items-center justify-center">
            <video 
              ref={videoRef}
              autoPlay 
              playsInline 
              muted
              className="w-full h-full object-cover grayscale contrast-125 opacity-80"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_40%,rgba(24,20,17,0.8)_100%)]"></div>
            
            {/* Brackets */}
            <div className="absolute inset-10 border-t-2 border-l-2 border-primary rounded-tl-xl w-8 h-8"></div>
            <div className="absolute top-10 right-10 border-t-2 border-r-2 border-primary rounded-tr-xl w-8 h-8"></div>
            <div className="absolute bottom-10 left-10 border-b-2 border-l-2 border-primary rounded-bl-xl w-8 h-8"></div>
            <div className="absolute bottom-10 right-10 border-b-2 border-r-2 border-primary rounded-br-xl w-8 h-8"></div>
          </div>
        </div>

        <div className="w-full flex flex-col items-center gap-8">
          <div className="text-center">
            <p className="text-slate-400 text-base">
              The aura changes with your mood.<br/>
              <span className="text-primary font-semibold">Mood detected: Potential Joy ✨</span>
            </p>
          </div>

          <div className="w-full max-w-sm flex flex-col gap-4">
            <button 
              onClick={onScan}
              className="flex items-center justify-center gap-3 w-full bg-primary text-white h-16 rounded-full text-lg font-bold tracking-tight shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95"
            >
              <Zap fill="currentColor" size={20} />
              Analyze My Vibe
            </button>

            <div className="flex items-center justify-center gap-6">
              <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                <ImageIcon size={20} />
              </button>
              <button className="p-5 rounded-full bg-white/10 text-primary border border-primary/20 hover:bg-white/15 transition-colors">
                <Camera size={32} fill="currentColor" />
              </button>
              <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                <RefreshCw size={20} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </motion.div>
  );
};

const AnalysisScreen = ({ 
  capturedImage, 
  onComplete 
}: { 
  capturedImage: string | null, 
  onComplete: (mood: Mood) => void 
}) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Analyzing facial cues...');

  useEffect(() => {
    let isMounted = true;
    
    const runAnalysis = async () => {
      if (!capturedImage) {
        onComplete('Reflective');
        return;
      }

      // Start progress animation
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) return 90; // Wait at 90% for API
          return prev + 5;
        });
      }, 100);

      try {
        const mood = await analyzeMoodFromImage(capturedImage.split(',')[1]);
        if (isMounted) {
          setStatus(`Mood detected: ${mood}!`);
          setProgress(100);
          setTimeout(() => onComplete(mood), 800);
        }
      } catch (error) {
        console.error("Analysis failed", error);
        if (isMounted) onComplete('Reflective');
      }

      return () => {
        clearInterval(interval);
        isMounted = false;
      };
    };

    runAnalysis();
  }, [capturedImage, onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="flex flex-col h-screen bg-bg-scanner"
    >
      <header className="flex items-center justify-between p-4">
        <button className="p-2">
          <X size={24} />
        </button>
        <h2 className="text-lg font-bold">Mood Scanner</h2>
        <button className="p-2">
          <HelpCircle size={24} />
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center">
        <div className="relative mb-12">
          <div className="w-64 h-64 border-2 border-primary/40 rounded-[40px] flex items-center justify-center overflow-hidden">
            {capturedImage ? (
              <img 
                src={capturedImage} 
                alt="Captured" 
                className="w-full h-full object-cover grayscale-[0.2]"
              />
            ) : (
              <div className="w-full h-full bg-zinc-800 animate-pulse" />
            )}
            <div className="absolute inset-0 bg-radial-gradient(circle, transparent 40%, rgba(24, 20, 17, 0.8) 100%)"></div>
            
            {/* Brackets */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-xl"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-xl"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-xl"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-xl"></div>
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-4 h-4 bg-primary/20 border border-primary/40 rounded-full animate-pulse"></div>
            </div>
          </div>
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
            <span className="text-primary font-bold tracking-widest uppercase text-xs whitespace-nowrap">A.I. Analysis Active</span>
          </div>
        </div>

        <div className="w-full max-w-sm px-6">
          <h2 className="text-2xl font-bold text-center mb-2">Detecting Vibe...</h2>
          <p className="text-white/60 text-sm text-center mb-8">Processing facial features and emotional cues.</p>
          
          <div className="bg-white/5 p-4 rounded-2xl">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">{status}</span>
              <span className="text-primary text-sm font-bold">{progress}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary shadow-[0_0_10px_rgba(244,140,37,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </main>
    </motion.div>
  );
};

const RecommendationsScreen = ({ mood, onBack }: { mood: Mood, onBack: () => void }) => {
  const config = MOOD_CONFIGS[mood];
  const products = PRODUCTS.filter(p => p.moods.includes(mood));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0 }}
      className="min-h-screen pb-24"
      style={{ backgroundColor: mood === 'Happy' ? '#221910' : '#141121' }}
    >
      <header className="sticky top-0 z-50 bg-inherit/80 blur-nav px-4 py-3 flex items-center justify-between">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-white/10 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-base font-bold tracking-tight">
          {mood === 'Happy' ? 'Mood-Based Recommendations' : 'Comfort Recommendations'}
        </h1>
        <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
          {mood === 'Happy' ? <Bell size={24} /> : <Search size={24} />}
        </button>
      </header>

      <main className="max-w-md mx-auto px-4 pt-6">
        {mood === 'Happy' ? (
          <div className="mb-8">
            <div className="flex items-center space-x-2 bg-primary/20 px-3 py-1 rounded-full border border-primary/30 w-fit mb-6">
              <span className="text-xl">😊</span>
              <span className="text-xs font-bold text-primary tracking-wider uppercase">Happy Mode</span>
            </div>
            <h1 className="text-4xl font-extrabold leading-tight mb-3">
              You're looking <span className="text-primary italic">bright!</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              {config.description}
            </p>
          </div>
        ) : (
          <section className="mb-8">
            <h2 className="text-[28px] font-bold leading-[1.2] tracking-tight mb-6">
              {config.headline} <br/> {config.description}
            </h2>
            <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
              <div className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-secondary/10 border border-secondary/20 px-4">
                <Zap size={16} className="text-secondary" />
                <p className="text-secondary text-sm font-semibold">Reflective Mood</p>
              </div>
              {['Cozy', 'Warmth', 'Calm'].map(tag => (
                <div key={tag} className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white/5 px-4">
                  <p className="text-slate-300 text-sm font-medium">{tag}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {mood === 'Happy' && (
          <div className="flex space-x-3 overflow-x-auto hide-scrollbar mb-8 -mx-4 px-4">
            <button className="bg-primary text-white px-5 py-2 rounded-full font-semibold whitespace-nowrap shadow-lg shadow-primary/20">All Picks</button>
            {['Home', 'Wellness', 'Gadgets'].map(cat => (
              <button key={cat} className="bg-white/5 border border-white/10 px-5 py-2 rounded-full font-medium whitespace-nowrap">{cat}</button>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Curated for you</h3>
          <span className="text-sm text-primary font-semibold">View All</span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {products.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col gap-2 group"
            >
              <div className={`relative aspect-[3/4] rounded-xl overflow-hidden bg-white/5 border border-white/5`}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <button className="absolute top-2 right-2 p-1.5 bg-white/20 backdrop-blur-md rounded-full text-white">
                  <Heart size={16} />
                </button>
                {product.tag && (
                  <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold tracking-widest uppercase text-black dark:text-white">
                    {product.tag}
                  </div>
                )}
                {mood === 'Happy' && (
                  <button className="absolute bottom-3 right-3 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform">
                    <ShoppingCart size={20} />
                  </button>
                )}
              </div>
              <div className="px-1">
                <p className="text-sm font-bold leading-snug line-clamp-1">{product.name}</p>
                <p className="text-xs text-slate-400">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {mood === 'Happy' && (
          <div className="mt-8 relative rounded-2xl overflow-hidden h-40 flex items-center p-6">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-orange-400 opacity-90"></div>
            <div className="relative z-10 w-2/3">
              <h4 className="text-white font-bold text-xl mb-1">Stay Radiant</h4>
              <p className="text-white/80 text-xs">Bundle these happy picks and save 15% on your order today.</p>
              <button className="mt-3 bg-white text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">Claim Deal</button>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-20">
              <Sun size={120} className="text-white" />
            </div>
          </div>
        )}

        {mood !== 'Happy' && (
          <div className="my-10 flex flex-col items-center justify-center gap-3 py-6 border-y border-white/5">
            <div className="relative flex items-center justify-center">
              <div className="absolute w-12 h-12 bg-secondary/20 rounded-full animate-ping"></div>
              <div className="relative w-10 h-10 bg-secondary/40 rounded-full flex items-center justify-center">
                <Smile size={24} className="text-white" />
              </div>
            </div>
            <p className="text-xs font-medium text-slate-400 text-center uppercase tracking-widest">A moment for yourself</p>
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-inherit/90 blur-nav border-t border-white/5 px-6 pt-3 pb-8 flex justify-between items-center">
        <button className={`flex flex-col items-center gap-1 ${mood === 'Happy' ? 'text-primary' : 'text-secondary'}`}>
          <Home size={24} />
          <span className="text-[10px] font-bold">{mood === 'Happy' ? 'Shop' : 'Discover'}</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-500">
          <Smile size={24} />
          <span className="text-[10px] font-medium">{mood === 'Happy' ? 'Mood' : 'Insights'}</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-500">
          <ShoppingBag size={24} />
          <span className="text-[10px] font-medium">{mood === 'Happy' ? 'Cart' : 'Store'}</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-500">
          <User size={24} />
          <span className="text-[10px] font-medium">{mood === 'Happy' ? 'Me' : 'Profile'}</span>
        </button>
      </nav>
    </motion.div>
  );
};

export default function App() {
  const [screen, setScreen] = useState<'scanner' | 'analysis' | 'recommendations'>('scanner');
  const [detectedMood, setDetectedMood] = useState<Mood>('Reflective');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (screen === 'scanner') {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [screen]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' },
        audio: false 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const handleScan = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
        setScreen('analysis');
      }
    }
  };

  const handleAnalysisComplete = (mood: Mood) => {
    setDetectedMood(mood);
    setScreen('recommendations');
  };

  return (
    <div className="max-w-md mx-auto h-screen overflow-x-hidden">
      <canvas ref={canvasRef} className="hidden" />
      <AnimatePresence mode="wait">
        {screen === 'scanner' && (
          <div key="scanner">
            <ScannerScreen onScan={handleScan} videoRef={videoRef} />
          </div>
        )}
        {screen === 'analysis' && (
          <div key="analysis">
            <AnalysisScreen capturedImage={capturedImage} onComplete={handleAnalysisComplete} />
          </div>
        )}
        {screen === 'recommendations' && (
          <div key="recommendations">
            <RecommendationsScreen 
              mood={detectedMood} 
              onBack={() => setScreen('scanner')} 
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
