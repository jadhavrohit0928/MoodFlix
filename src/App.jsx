import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, Play, Download, X, Star, Clock, 
  Calendar, ChevronRight, Filter, Heart, 
  Zap, Smile, Frown, CloudRain, Info, HardDrive, 
  Monitor, ShieldCheck, Mail, Lock, User, ArrowRight
} from 'lucide-react';

// --- MOCK DATA (Same as before) ---
const MOVIES_DB = [
  {
    id: 1,
    title: "Neon Horizon",
    year: 2024,
    rating: 8.8,
    runtime: "2h 14m",
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1920&auto=format&fit=crop",
    description: "In a future where memories are currency, a data thief stumbles upon a conspiracy that could wipe out humanity's collective history.",
    moods: ["Tense", "Mind-bending", "Dark"],
    genres: ["Sci-Fi", "Thriller", "Action"],
    files: [
      { res: "4K HDR", size: "8.4 GB", codec: "HEVC" },
      { res: "1080p", size: "2.1 GB", codec: "x264" }
    ]
  },
  {
    id: 2,
    title: "The Last Letter",
    year: 2023,
    rating: 9.2,
    runtime: "1h 58m",
    poster: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?q=80&w=800&auto=format&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?q=80&w=1920&auto=format&fit=crop",
    description: "A postman in 1940s London discovers an undelivered letter that changes the fate of two lovers separated by war.",
    moods: ["Emotional", "Romantic", "Bittersweet", "Love"],
    genres: ["Drama", "Romance", "History"],
    files: [
      { res: "1080p", size: "1.9 GB", codec: "x264" },
      { res: "720p", size: "900 MB", codec: "x264" }
    ]
  },
  {
    id: 3,
    title: "Cyber Rush",
    year: 2024,
    rating: 7.5,
    runtime: "1h 45m",
    poster: "https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?q=80&w=800&auto=format&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?q=80&w=1920&auto=format&fit=crop",
    description: "An underground racer must win the ultimate cyber-tournament to save his sister from a digital mafia.",
    moods: ["Adrenaline", "Fast", "Exciting"],
    genres: ["Action", "Sport", "Sci-Fi"],
    files: [
      { res: "4K", size: "6.2 GB", codec: "HEVC" },
      { res: "1080p", size: "1.5 GB", codec: "x264" }
    ]
  },
  {
    id: 4,
    title: "Silence of the Pines",
    year: 2022,
    rating: 8.1,
    runtime: "2h 05m",
    poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e63?q=80&w=800&auto=format&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1478720568477-152d9b164e63?q=80&w=1920&auto=format&fit=crop",
    description: "A retired detective is pulled back into a case when bodies start appearing in the frozen forests of Alaska.",
    moods: ["Chilling", "Mystery", "Dark"],
    genres: ["Crime", "Thriller", "Drama"],
    files: [
      { res: "1080p", size: "2.4 GB", codec: "x264" }
    ]
  },
  {
    id: 5,
    title: "Summer of '99",
    year: 2023,
    rating: 7.9,
    runtime: "1h 35m",
    poster: "https://images.unsplash.com/photo-1572293693249-1d2274439169?q=80&w=800&auto=format&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1572293693249-1d2274439169?q=80&w=1920&auto=format&fit=crop",
    description: "A group of friends embark on one last road trip before heading to college, discovering themselves along the way.",
    moods: ["Feel-good", "Nostalgic", "Friendship"],
    genres: ["Comedy", "Adventure", "Slice of Life"],
    files: [
      { res: "1080p", size: "1.4 GB", codec: "x264" },
      { res: "720p", size: "800 MB", codec: "x264" }
    ]
  },
  {
    id: 6,
    title: "The Void Walker",
    year: 2025,
    rating: 6.9,
    runtime: "2h 30m",
    poster: "https://images.unsplash.com/photo-1506452819137-0422416856f8?q=80&w=800&auto=format&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1506452819137-0422416856f8?q=80&w=1920&auto=format&fit=crop",
    description: "An astronaut stranded on a derelict station must fight hallucinations and a rogue AI to survive.",
    moods: ["Isolation", "Fear", "Survival"],
    genres: ["Horror", "Sci-Fi"],
    files: [
      { res: "4K HDR", size: "12 GB", codec: "HEVC" }
    ]
  }
];

// --- COMPONENTS ---

// 1. Tag Component
const Tag = ({ text, type = 'default' }) => {
  const styles = {
    default: "bg-gray-800 text-gray-300 border-gray-700",
    mood: "bg-purple-500/10 text-purple-300 border-purple-500/20",
    genre: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    rating: "bg-yellow-500/10 text-yellow-300 border-yellow-500/20",
  };

  return (
    <span className={`px-3 py-1 text-xs font-medium rounded-full border ${styles[type]} backdrop-blur-sm`}>
      {text}
    </span>
  );
};

// 2. Movie Card
const MovieCard = ({ movie, onClick }) => {
  return (
    <div 
      onClick={() => onClick(movie)}
      className="group relative h-[380px] w-full cursor-pointer overflow-hidden rounded-xl bg-gray-900 shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-purple-500/10"
    >
      <img 
        src={movie.poster} 
        alt={movie.title} 
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/40 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full p-5 translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
        <div className="mb-2 flex flex-wrap gap-2">
          {movie.moods.slice(0, 2).map((mood, idx) => (
            <span key={idx} className="text-[10px] uppercase tracking-wider text-purple-400 font-bold">
              {mood}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-bold text-white mb-1 leading-tight">{movie.title}</h3>
        <p className="text-gray-400 text-sm line-clamp-2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {movie.description}
        </p>
        <div className="flex items-center gap-3 text-xs text-gray-300 opacity-80">
          <span className="flex items-center gap-1"><Star size={12} className="text-yellow-500" /> {movie.rating}</span>
          <span>•</span>
          <span>{movie.year}</span>
        </div>
      </div>
    </div>
  );
};

// 3. Navigation Bar
const Navbar = ({ onSearch, searchTerm, onNavigate, isLoggedIn, onLogout }) => (
  <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-gray-950/80 backdrop-blur-md">
    <div className="container mx-auto flex items-center justify-between px-6 py-4">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('browse')}>
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
          <Play fill="white" className="text-white h-4 w-4" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">MoodFlix</span>
      </div>

      <div className="hidden md:flex flex-1 max-w-lg mx-8 relative group">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search size={18} className="text-gray-500 group-focus-within:text-purple-400 transition-colors" />
        </div>
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Try 'Sad + Drama'..." 
          className="w-full rounded-full bg-gray-900 border border-gray-800 py-2.5 pl-10 pr-4 text-sm text-gray-200 focus:border-purple-500/50 focus:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-purple-500/10 transition-all placeholder:text-gray-600"
        />
      </div>

      <div className="flex items-center gap-4">
        {isLoggedIn ? (
           <div className="flex items-center gap-4">
             <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 border-2 border-white/20" />
             <button onClick={onLogout} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Log Out</button>
           </div>
        ) : (
          <>
            <button onClick={() => onNavigate('login')} className="hidden sm:block text-sm font-medium text-gray-400 hover:text-white transition-colors">Log In</button>
            <button onClick={() => onNavigate('register')} className="rounded-full bg-white px-5 py-2 text-sm font-bold text-gray-950 hover:bg-gray-200 transition-colors">Sign Up</button>
          </>
        )}
      </div>
    </div>
  </nav>
);

// 4. Auth Page Component (New)
const AuthPage = ({ type, onNavigate, onLogin }) => {
  const isLogin = type === 'login';

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-gray-950">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />
        <div className="absolute top-40 right-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10 w-full max-w-md bg-gray-900/50 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl animate-scale-up">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 mb-4 shadow-lg shadow-purple-500/30">
            <Zap fill="white" className="text-white h-6 w-6" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">{isLogin ? "Welcome Back" : "Join MoodFlix"}</h2>
          <p className="text-gray-400 text-sm">
            {isLogin ? "Enter your credentials to access your account." : "Discover movies based on your true emotions."}
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          
          {!isLogin && (
            <div className="group relative">
              <User className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Full Name" 
                className="w-full bg-gray-950/50 border border-gray-800 rounded-lg py-3 pl-10 pr-4 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all placeholder:text-gray-600"
              />
            </div>
          )}

          <div className="group relative">
            <Mail className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={18} />
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-gray-950/50 border border-gray-800 rounded-lg py-3 pl-10 pr-4 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all placeholder:text-gray-600"
            />
          </div>

          <div className="group relative">
            <Lock className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={18} />
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full bg-gray-950/50 border border-gray-800 rounded-lg py-3 pl-10 pr-4 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all placeholder:text-gray-600"
            />
          </div>

          <button className="w-full bg-white text-gray-950 font-bold py-3 rounded-lg hover:bg-purple-50 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 mt-2">
            {isLogin ? "Sign In" : "Create Account"} <ArrowRight size={18} />
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => onNavigate(isLogin ? 'register' : 'login')}
            className="text-purple-400 hover:text-purple-300 font-semibold hover:underline"
          >
            {isLogin ? "Sign up" : "Log in"}
          </button>
        </div>
      </div>
    </div>
  );
};

// 5. Download Page
const DownloadPage = ({ movie, onBack }) => {
  return (
    <div className="min-h-screen bg-gray-950 text-white animate-fade-in pb-20">
       <button 
          onClick={onBack}
          className="fixed top-24 left-6 z-50 rounded-full bg-gray-800/50 p-2 backdrop-blur-md hover:bg-gray-700 transition-colors"
        >
          <X size={24} />
      </button>

      <div className="container mx-auto px-6 pt-32 max-w-4xl">
        <div className="flex flex-col md:flex-row gap-8 mb-12">
          <img 
            src={movie.poster} 
            alt={movie.title}
            className="w-48 h-72 object-cover rounded-xl shadow-2xl shadow-purple-900/20"
          />
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">Download <span className="text-purple-400">{movie.title}</span></h1>
            <p className="text-gray-400 mb-6">Select your preferred quality. Higher bitrate ensures better visual fidelity.</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl">
                <HardDrive className="text-purple-400 mb-2" size={20} />
                <div className="text-sm text-gray-500">Duration</div>
                <div className="font-semibold">{movie.runtime}</div>
              </div>
              <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl">
                <Star className="text-yellow-500 mb-2" size={20} />
                <div className="text-sm text-gray-500">IMDb Rating</div>
                <div className="font-semibold">{movie.rating}/10</div>
              </div>
              <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl">
                <ShieldCheck className="text-green-400 mb-2" size={20} />
                <div className="text-sm text-gray-500">Status</div>
                <div className="font-semibold">Verified</div>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Monitor className="text-gray-400" /> Available Files
        </h2>

        <div className="space-y-4">
          {movie.files.map((file, idx) => (
            <div key={idx} className="group flex items-center justify-between bg-gray-900 border border-gray-800 p-5 rounded-xl hover:border-purple-500/30 hover:bg-gray-800 transition-all">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-gray-800 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                  <span className="font-bold text-xs text-gray-300 group-hover:text-purple-300">{file.format}</span>
                </div>
                <div>
                  <div className="font-bold text-lg text-white group-hover:text-purple-200">{file.res}</div>
                  <div className="text-sm text-gray-500">{file.codec} • {file.size}</div>
                </div>
              </div>
              
              <button className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-bold text-gray-950 hover:bg-purple-400 hover:text-white hover:scale-105 transition-all">
                <Download size={18} />
                Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 6. Main App Logic
const App = () => {
  const [activeMovie, setActiveMovie] = useState(null);
  const [view, setView] = useState('browse'); // 'browse' | 'details' | 'download' | 'login' | 'register'
  const [searchTerm, setSearchTerm] = useState('');
  const [activeMood, setActiveMood] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Discovery Engine Logic
  const filteredMovies = useMemo(() => {
    let result = MOVIES_DB;
    if (activeMood) {
      result = result.filter(m => m.moods.includes(activeMood));
    }
    if (searchTerm.trim()) {
      const lowerSearch = searchTerm.toLowerCase();
      if (lowerSearch.includes('+')) {
        const terms = lowerSearch.split('+').map(t => t.trim());
        result = result.filter(movie => {
          const combinedMeta = [...movie.moods, ...movie.genres, movie.title].join(' ').toLowerCase();
          return terms.every(term => combinedMeta.includes(term));
        });
      } else {
        result = result.filter(movie => 
          movie.title.toLowerCase().includes(lowerSearch) ||
          movie.moods.some(m => m.toLowerCase().includes(lowerSearch)) ||
          movie.genres.some(g => g.toLowerCase().includes(lowerSearch))
        );
      }
    }
    return result;
  }, [searchTerm, activeMood]);

  const handleMovieClick = (movie) => {
    setActiveMovie(movie);
    setView('details');
  };

  const startDownload = () => {
    if (!isLoggedIn) {
      setView('login'); // Force login before download
    } else {
      setView('download');
    }
  };

  const closeDetails = () => {
    setView('browse');
    setActiveMovie(null);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setView('browse'); // Redirect to home after login
  };

  // --- VIEW ROUTING ---
  if (view === 'login' || view === 'register') {
    return <AuthPage type={view} onNavigate={setView} onLogin={handleLogin} />;
  }

  if (view === 'download' && activeMovie) {
    return <DownloadPage movie={activeMovie} onBack={() => setView('details')} />;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-purple-500/30">
      <Navbar 
        onSearch={setSearchTerm} 
        searchTerm={searchTerm} 
        onNavigate={setView}
        isLoggedIn={isLoggedIn}
        onLogout={() => setIsLoggedIn(false)}
      />

      {/* Hero Section */}
      {!activeMood && !searchTerm && (
        <div className="relative h-[60vh] w-full overflow-hidden">
          <div className="absolute inset-0">
             <img 
              src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1920&auto=format&fit=crop" 
              className="h-full w-full object-cover opacity-60" 
              alt="Hero"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-transparent to-transparent" />
          </div>
          
          <div className="container mx-auto relative h-full flex items-center px-6">
            <div className="max-w-2xl animate-slide-up">
              <span className="bg-purple-600 text-white px-3 py-1 text-xs font-bold rounded uppercase tracking-widest mb-4 inline-block">
                Editor's Choice
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
                Cinematic <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Emotions.</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 max-w-lg leading-relaxed">
                Don't just watch a movie. Experience a feeling. Discover cinema based on your mood, heart, and soul.
              </p>
              <div className="flex gap-4">
                <button className="bg-white text-gray-950 px-8 py-3.5 rounded-full font-bold hover:bg-gray-200 transition-colors flex items-center gap-2">
                  <Play size={20} fill="currentColor" /> Start Watching
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="container mx-auto px-6 py-12">
        <div className="mb-10">
          <h2 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-4">I want to feel...</h2>
          <div className="flex flex-wrap gap-3">
            {["Adrenaline", "Melancholy", "Love", "Fear", "Mind-bending", "Nostalgic"].map(mood => (
              <button 
                key={mood}
                onClick={() => setActiveMood(activeMood === mood ? null : mood)}
                className={`px-6 py-2 rounded-full border transition-all duration-300 ${
                  activeMood === mood 
                    ? 'bg-purple-600 border-purple-600 text-white shadow-lg shadow-purple-600/25' 
                    : 'bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-600 hover:text-white'
                }`}
              >
                {mood}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            {searchTerm ? `Results for "${searchTerm}"` : activeMood ? `${activeMood} Movies` : "Trending Now"}
          </h2>
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 border border-gray-800 rounded-lg px-3 py-1">
            <Filter size={14} />
            <span>Sort by: Popularity</span>
          </div>
        </div>

        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} onClick={handleMovieClick} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <div className="inline-block p-4 rounded-full bg-gray-900 mb-4">
              <Search size={32} className="text-gray-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-300">No matches found</h3>
            <p className="text-gray-500 mt-2">Try searching for simple moods like "Happy" or "Dark".</p>
          </div>
        )}
      </main>

      {/* Details Modal */}
      {view === 'details' && activeMovie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fade-in" onClick={closeDetails} />
          
          <div className="relative w-full max-w-5xl bg-gray-900 rounded-2xl overflow-hidden shadow-2xl animate-scale-up border border-gray-800 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={closeDetails}
              className="absolute top-4 right-4 z-20 p-2 bg-black/50 rounded-full text-white hover:bg-white hover:text-black transition-colors"
            >
              <X size={20} />
            </button>

            <div className="relative h-[400px]">
              <img src={activeMovie.backdrop} className="w-full h-full object-cover" alt="Backdrop" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
                <div className="flex flex-wrap gap-2 mb-4">
                  {activeMovie.genres.map(g => <Tag key={g} text={g} type="genre" />)}
                  {activeMovie.moods.map(m => <Tag key={m} text={m} type="mood" />)}
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">{activeMovie.title}</h2>
                <div className="flex items-center gap-6 text-sm md:text-base text-gray-300">
                  <span className="text-green-400 font-bold flex items-center gap-1">
                    <Star fill="currentColor" size={16} /> {activeMovie.rating} Match
                  </span>
                  <span>{activeMovie.year}</span>
                  <span>{activeMovie.runtime}</span>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12 flex flex-col md:flex-row gap-12">
              <div className="flex-1">
                <p className="text-lg text-gray-300 leading-relaxed mb-8">
                  {activeMovie.description}
                </p>
                
                <div className="flex gap-4">
                  <button className="flex-1 bg-white text-gray-950 font-bold py-3.5 px-6 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                    <Play fill="currentColor" size={18} /> Watch Trailer
                  </button>
                  <button 
                    onClick={startDownload}
                    className="flex-1 bg-gray-800 text-white font-bold py-3.5 px-6 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 border border-gray-700"
                  >
                    <Download size={18} /> Download
                  </button>
                  <button className="p-3.5 rounded-lg border border-gray-700 hover:border-gray-500 text-gray-400 hover:text-white transition-colors">
                    <Heart size={20} />
                  </button>
                </div>
              </div>

              <div className="w-full md:w-64 space-y-6 text-sm text-gray-400 border-t md:border-t-0 md:border-l border-gray-800 pt-8 md:pt-0 md:pl-8">
                <div>
                  <span className="block text-gray-500 mb-1">Director</span>
                  <span className="text-white">Christopher Nolan</span>
                </div>
                <div>
                  <span className="block text-gray-500 mb-1">Cast</span>
                  <span className="text-white">Cillian Murphy, Emily Blunt</span>
                </div>
                <div>
                  <span className="block text-gray-500 mb-1">Mood Tone</span>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 w-[80%]" />
                    </div>
                    <span className="text-xs">Intense</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes scale-up {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-slide-up { animation: slide-up 0.6s ease-out forwards; }
        .animate-scale-up { animation: scale-up 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>
    </div>
  );
};

export default App;