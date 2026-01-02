import React, { useState, useMemo } from 'react';
import { 
  Search, Play, Download, X, Star, 
  Filter, Heart, Zap, Mail, Lock, User, ArrowRight,
  Globe, Clapperboard, Monitor, HardDrive, ShieldCheck
} from 'lucide-react';

// --- EXPANDED DATABASE (50 Mixed Movies) ---
// Note: We use the local images downloaded by the script (movie-1.jpg to movie-50.jpg)
const generateDB = () => {
  const rawData = [
    // --- HOLLYWOOD (1-17) ---
    { id: 1, title: "Inception", ind: "Hollywood", yr: 2010, rt: 8.8, m: ["Mind-bending", "Adrenaline"], g: ["Sci-Fi", "Thriller"] },
    { id: 2, title: "Interstellar", ind: "Hollywood", yr: 2014, rt: 8.7, m: ["Mind-bending", "Emotional"], g: ["Sci-Fi", "Drama"] },
    { id: 3, title: "The Dark Knight", ind: "Hollywood", yr: 2008, rt: 9.0, m: ["Dark", "Adrenaline"], g: ["Action", "Crime"] },
    { id: 4, title: "La La Land", ind: "Hollywood", yr: 2016, rt: 8.0, m: ["Love", "Melancholy"], g: ["Romance", "Musical"] },
    { id: 5, title: "Avengers: Endgame", ind: "Hollywood", yr: 2019, rt: 8.4, m: ["Adrenaline", "Emotional"], g: ["Action", "Sci-Fi"] },
    { id: 6, title: "Titanic", ind: "Hollywood", yr: 1997, rt: 7.9, m: ["Love", "Melancholy"], g: ["Romance", "Drama"] },
    { id: 7, title: "Joker", ind: "Hollywood", yr: 2019, rt: 8.4, m: ["Dark", "Melancholy"], g: ["Crime", "Drama"] },
    { id: 8, title: "The Matrix", ind: "Hollywood", yr: 1999, rt: 8.7, m: ["Mind-bending", "Adrenaline"], g: ["Sci-Fi", "Action"] },
    { id: 9, title: "Forrest Gump", ind: "Hollywood", yr: 1994, rt: 8.8, m: ["Inspiring", "Nostalgic"], g: ["Drama", "Romance"] },
    { id: 10, title: "Gladiator", ind: "Hollywood", yr: 2000, rt: 8.5, m: ["Adrenaline", "Inspiring"], g: ["Action", "Drama"] },
    { id: 11, title: "Pulp Fiction", ind: "Hollywood", yr: 1994, rt: 8.9, m: ["Dark", "Adrenaline"], g: ["Crime", "Drama"] },
    { id: 12, title: "Avatar", ind: "Hollywood", yr: 2009, rt: 7.9, m: ["Adrenaline", "Inspiring"], g: ["Sci-Fi", "Adventure"] },
    { id: 13, title: "The Lion King", ind: "Hollywood", yr: 1994, rt: 8.5, m: ["Nostalgic", "Emotional"], g: ["Animation", "Drama"] },
    { id: 14, title: "Fight Club", ind: "Hollywood", yr: 1999, rt: 8.8, m: ["Dark", "Mind-bending"], g: ["Drama", "Thriller"] },
    { id: 15, title: "Coco", ind: "Hollywood", yr: 2017, rt: 8.4, m: ["Emotional", "Love"], g: ["Animation", "Family"] },
    { id: 16, title: "Dune", ind: "Hollywood", yr: 2021, rt: 8.0, m: ["Adrenaline", "Mind-bending"], g: ["Sci-Fi", "Adventure"] },
    { id: 17, title: "Oppenheimer", ind: "Hollywood", yr: 2023, rt: 8.6, m: ["Dark", "Mind-bending"], g: ["Biography", "Drama"] },

    // --- BOLLYWOOD (18-34) ---
    { id: 18, title: "3 Idiots", ind: "Bollywood", yr: 2009, rt: 8.4, m: ["Inspiring", "Nostalgic"], g: ["Comedy", "Drama"] },
    { id: 19, title: "Dangal", ind: "Bollywood", yr: 2016, rt: 8.3, m: ["Inspiring", "Adrenaline"], g: ["Sport", "Drama"] },
    { id: 20, title: "Sholay", ind: "Bollywood", yr: 1975, rt: 8.1, m: ["Adrenaline", "Nostalgic"], g: ["Action", "Adventure"] },
    { id: 21, title: "DDLJ", ind: "Bollywood", yr: 1995, rt: 8.0, m: ["Love", "Nostalgic"], g: ["Romance", "Drama"] },
    { id: 22, title: "Lagaan", ind: "Bollywood", yr: 2001, rt: 8.1, m: ["Inspiring", "Adrenaline"], g: ["Sport", "Drama"] },
    { id: 23, title: "Zindagi Na Milegi Dobara", ind: "Bollywood", yr: 2011, rt: 8.2, m: ["Feel-good", "Friendship"], g: ["Drama", "Adventure"] },
    { id: 24, title: "PK", ind: "Bollywood", yr: 2014, rt: 8.1, m: ["Inspiring", "Comedy"], g: ["Comedy", "Sci-Fi"] },
    { id: 25, title: "Barfi!", ind: "Bollywood", yr: 2012, rt: 8.1, m: ["Love", "Melancholy"], g: ["Romance", "Comedy"] },
    { id: 26, title: "Gangs of Wasseypur", ind: "Bollywood", yr: 2012, rt: 8.2, m: ["Dark", "Adrenaline"], g: ["Crime", "Action"] },
    { id: 27, title: "Andhadhun", ind: "Bollywood", yr: 2018, rt: 8.2, m: ["Mind-bending", "Dark"], g: ["Thriller", "Crime"] },
    { id: 28, title: "Tumbbad", ind: "Bollywood", yr: 2018, rt: 8.2, m: ["Fear", "Dark"], g: ["Horror", "Fantasy"] },
    { id: 29, title: "Queen", ind: "Bollywood", yr: 2013, rt: 8.1, m: ["Inspiring", "Feel-good"], g: ["Comedy", "Drama"] },
    { id: 30, title: "Swades", ind: "Bollywood", yr: 2004, rt: 8.2, m: ["Inspiring", "Nostalgic"], g: ["Drama", "Global"] },
    { id: 31, title: "Drishyam", ind: "Bollywood", yr: 2015, rt: 8.2, m: ["Mind-bending", "Tense"], g: ["Thriller", "Crime"] },
    { id: 32, title: "Bajrangi Bhaijaan", ind: "Bollywood", yr: 2015, rt: 8.1, m: ["Emotional", "Love"], g: ["Action", "Drama"] },
    { id: 33, title: "Rockstar", ind: "Bollywood", yr: 2011, rt: 7.7, m: ["Melancholy", "Love"], g: ["Musical", "Drama"] },
    { id: 34, title: "Stree", ind: "Bollywood", yr: 2018, rt: 7.5, m: ["Fear", "Comedy"], g: ["Horror", "Comedy"] },

    // --- TOLLYWOOD / SOUTH (35-50) ---
    { id: 35, title: "Baahubali: The Beginning", ind: "Tollywood", yr: 2015, rt: 8.0, m: ["Adrenaline", "Epic"], g: ["Action", "History"] },
    { id: 36, title: "Baahubali 2", ind: "Tollywood", yr: 2017, rt: 8.2, m: ["Adrenaline", "Emotional"], g: ["Action", "Fantasy"] },
    { id: 37, title: "RRR", ind: "Tollywood", yr: 2022, rt: 7.8, m: ["Adrenaline", "Friendship"], g: ["Action", "Drama"] },
    { id: 38, title: "KGF: Chapter 1", ind: "Tollywood", yr: 2018, rt: 8.2, m: ["Adrenaline", "Dark"], g: ["Action", "Crime"] },
    { id: 39, title: "KGF: Chapter 2", ind: "Tollywood", yr: 2022, rt: 8.3, m: ["Adrenaline", "Dark"], g: ["Action", "Crime"] },
    { id: 40, title: "Pushpa: The Rise", ind: "Tollywood", yr: 2021, rt: 7.6, m: ["Adrenaline", "Style"], g: ["Action", "Crime"] },
    { id: 41, title: "Kantara", ind: "Tollywood", yr: 2022, rt: 8.3, m: ["Fear", "Mind-bending"], g: ["Thriller", "Fantasy"] },
    { id: 42, title: "Eega", ind: "Tollywood", yr: 2012, rt: 7.7, m: ["Funny", "Inventive"], g: ["Fantasy", "Action"] },
    { id: 43, title: "Vikram", ind: "Tollywood", yr: 2022, rt: 8.3, m: ["Dark", "Adrenaline"], g: ["Action", "Thriller"] },
    { id: 44, title: "Magadheera", ind: "Tollywood", yr: 2009, rt: 7.7, m: ["Love", "Adrenaline"], g: ["Action", "Fantasy"] },
    { id: 45, title: "Arjun Reddy", ind: "Tollywood", yr: 2017, rt: 8.0, m: ["Dark", "Love"], g: ["Romance", "Drama"] },
    { id: 46, title: "Jersey", ind: "Tollywood", yr: 2019, rt: 8.5, m: ["Emotional", "Inspiring"], g: ["Sport", "Drama"] },
    { id: 47, title: "Mahanati", ind: "Tollywood", yr: 2018, rt: 8.5, m: ["Emotional", "Nostalgic"], g: ["Biography", "Drama"] },
    { id: 48, title: "Super Deluxe", ind: "Tollywood", yr: 2019, rt: 8.3, m: ["Mind-bending", "Dark"], g: ["Thriller", "Drama"] },
    { id: 49, title: "Kaithi", ind: "Tollywood", yr: 2019, rt: 8.4, m: ["Adrenaline", "Tense"], g: ["Action", "Thriller"] },
    { id: 50, title: "Sita Ramam", ind: "Tollywood", yr: 2022, rt: 8.6, m: ["Love", "Emotional"], g: ["Romance", "Drama"] },
  ];

  return rawData.map(m => ({
    ...m,
    poster: `/posters/movie-${m.id}.jpg`,
    backdrop: `/posters/movie-${m.id}.jpg`, 
    runtime: `${Math.floor(Math.random() * 60 + 90)}m`,
    description: `Experience the cinematic brilliance of ${m.title}, a defining moment in ${m.ind} history featuring stellar performances and gripping storytelling.`,
    moods: m.m || ["Drama"],
    genres: m.g || ["General"],
    files: [
      { res: "4K HDR", size: "8.4 GB", codec: "HEVC" },
      { res: "1080p", size: "2.1 GB", codec: "x264" }
    ]
  }));
};

const MOVIES_DB = generateDB();

// --- COMPONENTS ---

const Tag = ({ text, type = 'default' }) => {
  const styles = {
    default: "bg-gray-800 text-gray-300 border-gray-700",
    mood: "bg-purple-500/10 text-purple-300 border-purple-500/20",
    genre: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    rating: "bg-yellow-500/10 text-yellow-300 border-yellow-500/20",
    ind: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  };
  return (
    <span className={`px-3 py-1 text-xs font-medium rounded-full border ${styles[type]} backdrop-blur-sm whitespace-nowrap`}>
      {text}
    </span>
  );
};

const MovieCard = ({ movie, onClick }) => (
  <div 
    onClick={() => onClick(movie)}
    className="group relative h-[420px] w-full cursor-pointer overflow-hidden rounded-xl bg-gray-900 shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-purple-500/10"
  >
    <img 
      src={movie.poster} 
      alt={movie.title} 
      onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400"; }}
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/20 to-transparent" />
    <div className="absolute top-3 right-3">
      <Tag text={movie.ind} type="ind" />
    </div>
    <div className="absolute bottom-0 left-0 w-full p-5 translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
      <div className="mb-2 flex flex-wrap gap-2">
        {movie.moods.slice(0, 2).map((mood, idx) => (
          <span key={idx} className="text-[10px] uppercase tracking-wider text-purple-400 font-bold">
            {mood}
          </span>
        ))}
      </div>
      <h3 className="text-xl font-bold text-white mb-1 leading-tight">{movie.title}</h3>
      <p className="text-gray-400 text-xs line-clamp-2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {movie.description}
      </p>
      <div className="flex items-center gap-3 text-xs text-gray-300 opacity-80">
        <span className="flex items-center gap-1"><Star size={12} className="text-yellow-500" /> {movie.rt}</span>
        <span>•</span>
        <span>{movie.yr}</span>
      </div>
    </div>
  </div>
);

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
          placeholder="Search movies, moods, or genres..." 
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

const AuthPage = ({ type, onNavigate, onLogin }) => {
  const isLogin = type === 'login';
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gray-950">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />
        <div className="absolute top-40 right-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[80px]" />
      </div>
      <div className="relative z-10 w-full max-w-md bg-gray-900/50 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl animate-scale-up">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 mb-4 shadow-lg shadow-purple-500/30">
            <Zap fill="white" className="text-white h-6 w-6" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">{isLogin ? "Welcome Back" : "Join MoodFlix"}</h2>
          <p className="text-gray-400 text-sm">
            {isLogin ? "Enter your credentials to access your account." : "Discover movies based on your true emotions."}
          </p>
        </div>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          {!isLogin && (
            <div className="group relative">
              <User className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={18} />
              <input type="text" placeholder="Full Name" className="w-full bg-gray-950/50 border border-gray-800 rounded-lg py-3 pl-10 pr-4 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all placeholder:text-gray-600" />
            </div>
          )}
          <div className="group relative">
            <Mail className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={18} />
            <input type="email" placeholder="Email Address" className="w-full bg-gray-950/50 border border-gray-800 rounded-lg py-3 pl-10 pr-4 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all placeholder:text-gray-600" />
          </div>
          <div className="group relative">
            <Lock className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={18} />
            <input type="password" placeholder="Password" className="w-full bg-gray-950/50 border border-gray-800 rounded-lg py-3 pl-10 pr-4 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all placeholder:text-gray-600" />
          </div>
          <button className="w-full bg-white text-gray-950 font-bold py-3 rounded-lg hover:bg-purple-50 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 mt-2">
            {isLogin ? "Sign In" : "Create Account"} <ArrowRight size={18} />
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-500">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => onNavigate(isLogin ? 'register' : 'login')} className="text-purple-400 hover:text-purple-300 font-semibold hover:underline">
            {isLogin ? "Sign up" : "Log in"}
          </button>
        </div>
      </div>
    </div>
  );
};

const DownloadPage = ({ movie, onBack }) => {
  return (
    <div className="min-h-screen bg-gray-950 text-white animate-fade-in pb-20">
       <button onClick={onBack} className="fixed top-24 left-6 z-50 rounded-full bg-gray-800/50 p-2 backdrop-blur-md hover:bg-gray-700 transition-colors">
          <X size={24} />
      </button>

      <div className="container mx-auto px-6 pt-32 max-w-4xl">
        <div className="flex flex-col md:flex-row gap-8 mb-12">
          <img src={movie.poster} alt={movie.title} className="w-48 h-72 object-cover rounded-xl shadow-2xl shadow-purple-900/20" />
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">Download <span className="text-purple-400">{movie.title}</span></h1>
            <p className="text-gray-400 mb-6">Select your preferred quality.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl">
                <HardDrive className="text-purple-400 mb-2" size={20} />
                <div className="text-sm text-gray-500">Duration</div>
                <div className="font-semibold">{movie.runtime}</div>
              </div>
              <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl">
                <Star className="text-yellow-500 mb-2" size={20} />
                <div className="text-sm text-gray-500">IMDb Rating</div>
                <div className="font-semibold">{movie.rt}/10</div>
              </div>
              <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl">
                <ShieldCheck className="text-green-400 mb-2" size={20} />
                <div className="text-sm text-gray-500">Status</div>
                <div className="font-semibold">Verified</div>
              </div>
            </div>
          </div>
        </div>
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Monitor className="text-gray-400" /> Available Files</h2>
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
                <Download size={18} /> Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const App = () => {
  const [activeMovie, setActiveMovie] = useState(null);
  const [view, setView] = useState('browse');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeMood, setActiveMood] = useState(null);
  const [activeIndustry, setActiveIndustry] = useState('All'); // 'All', 'Hollywood', 'Bollywood', 'Tollywood'
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Discovery Engine Logic
  const filteredMovies = useMemo(() => {
    let result = MOVIES_DB;
    // 1. Industry Filter
    if (activeIndustry !== 'All') {
      result = result.filter(m => m.ind === activeIndustry);
    }
    // 2. Mood Filter
    if (activeMood) {
      result = result.filter(m => m.moods.includes(activeMood));
    }
    // 3. Search Filter
    if (searchTerm.trim()) {
      const lowerSearch = searchTerm.toLowerCase();
      if (lowerSearch.includes('+')) {
        const terms = lowerSearch.split('+').map(t => t.trim());
        result = result.filter(movie => {
          const combinedMeta = [...movie.moods, ...movie.genres, movie.title, movie.ind].join(' ').toLowerCase();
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
  }, [searchTerm, activeMood, activeIndustry]);

  const handleMovieClick = (movie) => {
    setActiveMovie(movie);
    setView('details');
  };

  const startDownload = () => {
    if (!isLoggedIn) {
      setView('login');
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
    setView('browse');
  };

  if (view === 'login' || view === 'register') {
    return <AuthPage type={view} onNavigate={setView} onLogin={handleLogin} />;
  }

  if (view === 'download' && activeMovie) {
    return <DownloadPage movie={activeMovie} onBack={() => setView('details')} />;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-purple-500/30">
      <Navbar onSearch={setSearchTerm} searchTerm={searchTerm} onNavigate={setView} isLoggedIn={isLoggedIn} onLogout={() => setIsLoggedIn(false)} />

      {!activeMood && !searchTerm && (
        <div className="relative h-[50vh] w-full overflow-hidden">
          <div className="absolute inset-0">
             <img src="/posters/movie-1.jpg" className="h-full w-full object-cover opacity-50" alt="Hero" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
          </div>
          <div className="container mx-auto relative h-full flex items-center px-6">
            <div className="max-w-2xl animate-slide-up">
              <span className="bg-purple-600 text-white px-3 py-1 text-xs font-bold rounded uppercase tracking-widest mb-4 inline-block">MoodFlix Exclusive</span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 leading-tight">Discover Cinema <br/> Across Borders.</h1>
              <p className="text-gray-300 mb-6">Hollywood blockbusters, Bollywood emotions, and Tollywood action.</p>
              <button className="bg-white text-gray-950 px-6 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors flex items-center gap-2">
                <Play size={20} fill="currentColor" /> Start Watching
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="container mx-auto px-6 py-10">
        {/* FILTERS SECTION */}
        <div className="mb-10 flex flex-col md:flex-row gap-8 justify-between">
          {/* Industry Toggle */}
          <div>
             <h2 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
               <Globe size={16} /> Industry
             </h2>
             <div className="flex gap-2">
                {['All', 'Hollywood', 'Bollywood', 'Tollywood'].map(ind => (
                  <button 
                    key={ind}
                    onClick={() => setActiveIndustry(ind)}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                      activeIndustry === ind 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-gray-900 text-gray-400 hover:text-white border border-gray-800'
                    }`}
                  >
                    {ind}
                  </button>
                ))}
             </div>
          </div>

          {/* Mood Toggle */}
          <div className="flex-1">
            <h2 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Heart size={16} /> Mood
            </h2>
            <div className="flex flex-wrap gap-3">
              {["Adrenaline", "Melancholy", "Love", "Fear", "Mind-bending", "Nostalgic"].map(mood => (
                <button 
                  key={mood}
                  onClick={() => setActiveMood(activeMood === mood ? null : mood)}
                  className={`px-4 py-2 rounded-full text-sm border transition-all duration-300 ${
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
        </div>

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Clapperboard size={24} className="text-purple-500" />
            {searchTerm ? `Results for "${searchTerm}"` : `${activeIndustry === 'All' ? 'Global' : activeIndustry} Library`}
          </h2>
          <span className="text-gray-500 text-sm">{filteredMovies.length} Titles</span>
        </div>

        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} onClick={handleMovieClick} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <h3 className="text-xl font-bold text-gray-300">No matches found</h3>
            <p className="text-gray-500 mt-2">Try switching the Industry filter or searching for something else.</p>
          </div>
        )}
      </main>

      {/* Details Modal */}
      {view === 'details' && activeMovie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fade-in" onClick={closeDetails} />
          <div className="relative w-full max-w-5xl bg-gray-900 rounded-2xl overflow-hidden shadow-2xl animate-scale-up border border-gray-800 max-h-[90vh] overflow-y-auto">
            <button onClick={closeDetails} className="absolute top-4 right-4 z-20 p-2 bg-black/50 rounded-full text-white hover:bg-white hover:text-black transition-colors"><X size={20} /></button>
            <div className="relative h-[400px]">
              <img src={activeMovie.backdrop} className="w-full h-full object-cover" alt="Backdrop" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Tag text={activeMovie.ind} type="ind" />
                  {activeMovie.genres.map(g => <Tag key={g} text={g} type="genre" />)}
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">{activeMovie.title}</h2>
                <div className="flex items-center gap-6 text-sm md:text-base text-gray-300">
                  <span className="text-green-400 font-bold flex items-center gap-1"><Star fill="currentColor" size={16} /> {activeMovie.rt} Match</span>
                  <span>{activeMovie.yr}</span>
                  <span>{activeMovie.runtime}</span>
                </div>
              </div>
            </div>
            <div className="p-8 md:p-12 flex flex-col md:flex-row gap-12">
              <div className="flex-1">
                <p className="text-lg text-gray-300 leading-relaxed mb-8">{activeMovie.description}</p>
                <div className="flex gap-4">
                  <button onClick={startDownload} className="flex-1 bg-gray-800 text-white font-bold py-3.5 px-6 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 border border-gray-700"><Download size={18} /> Download</button>
                  <button className="p-3.5 rounded-lg border border-gray-700 hover:border-gray-500 text-gray-400 hover:text-white transition-colors"><Heart size={20} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes scale-up { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-slide-up { animation: slide-up 0.6s ease-out forwards; }
        .animate-scale-up { animation: scale-up 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>
    </div>
  );
};

export default App;