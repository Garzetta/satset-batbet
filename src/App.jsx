import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Sparkles, RotateCcw, Navigation, Zap, Filter, Clock, Heart, Star, TrendingUp, X } from 'lucide-react';

const SATSET = () => {
  const [screen, setScreen] = useState('landing');
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [slotText, setSlotText] = useState('???');
  const [budget, setBudget] = useState(50000);
  const [radius, setRadius] = useState(2);
  const [mood, setMood] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [spinProgress, setSpinProgress] = useState(0);
  const holdTimerRef = useRef(null);
  const [isHolding, setIsHolding] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [stats, setStats] = useState({ totalSpins: 0, favoriteCategory: null });

  const rotatingTexts = [
    "Bingung mau makan apa?",
    "Capek pacar bilang terserah terus?",
    "Pengen makan enak tapi takut dompet teriak?",
    "Scroll mulu, keburu tutup nih!",
    "Hidup udah ribet, makan jangan dibikin ribet!"
  ];

  useEffect(() => {
    if (screen === 'landing') {
      const interval = setInterval(() => {
        setCurrentTextIndex(prev => (prev + 1) % rotatingTexts.length);
      }, 2500);
      return () => clearInterval(interval);
    }
  }, [screen]);

  const restaurantDatabase = [
    { name: 'Warteg Bahari', category: 'comfort', price: 15000, rating: 4.5, distance: 0.3, lat: -6.2088, lng: 106.8456, address: 'Jl. Sudirman 123', hours: '06:00-21:00', popular: true },
    { name: 'Nasi Uduk Kebon Kacang', category: 'comfort', price: 20000, rating: 4.7, distance: 0.5, lat: -6.2000, lng: 106.8200, address: 'Jl. Kebon Kacang 45', hours: '05:00-12:00' },
    { name: 'Nasi Goreng Kambing', category: 'spicy', price: 35000, rating: 4.6, distance: 1.2, lat: -6.1950, lng: 106.8350, address: 'Jl. Kebon Sirih 78', hours: '17:00-02:00', popular: true },
    { name: 'Nasi Padang Sederhana', category: 'comfort', price: 25000, rating: 4.4, distance: 0.8, lat: -6.2100, lng: 106.8300, address: 'Jl. Sabang 22', hours: '08:00-22:00' },
    { name: 'Bakmi GM', category: 'fancy', price: 45000, rating: 4.8, distance: 1.5, lat: -6.2200, lng: 106.8100, address: 'Grand Indonesia', hours: '10:00-22:00', popular: true },
    { name: 'Mie Ayam Jamur', category: 'comfort', price: 18000, rating: 4.3, distance: 0.4, lat: -6.2050, lng: 106.8400, address: 'Jl. Cikini Raya 56', hours: '09:00-20:00' },
    { name: 'Bakso Boedjangan', category: 'comfort', price: 22000, rating: 4.5, distance: 0.9, lat: -6.2150, lng: 106.8250, address: 'Jl. Wahid Hasyim 12', hours: '10:00-21:00' },
    { name: 'Mie Gacoan', category: 'spicy', price: 15000, rating: 4.6, distance: 2.0, lat: -6.1900, lng: 106.8500, address: 'Jl. Thamrin City', hours: '11:00-23:00', popular: true },
    { name: 'Ayam Geprek Bensu', category: 'spicy', price: 25000, rating: 4.4, distance: 1.0, lat: -6.2080, lng: 106.8380, address: 'Jl. Menteng Raya 89', hours: '10:00-22:00' },
    { name: 'Ayam Bakar Wong Solo', category: 'fancy', price: 35000, rating: 4.5, distance: 1.8, lat: -6.1850, lng: 106.8280, address: 'Plaza Indonesia', hours: '10:00-22:00' },
    { name: 'KFC Sarinah', category: 'fast', price: 40000, rating: 4.2, distance: 0.7, lat: -6.1975, lng: 106.8225, address: 'Sarinah Lt. 3', hours: '09:00-21:00' },
    { name: 'Ayam Penyet Ria', category: 'comfort', price: 20000, rating: 4.3, distance: 0.6, lat: -6.2120, lng: 106.8420, address: 'Jl. Salemba 34', hours: '10:00-22:00' },
    { name: 'Kopi Kenangan', category: 'cafe', price: 25000, rating: 4.7, distance: 0.2, lat: -6.2090, lng: 106.8440, address: 'Jl. Sudirman 45', hours: '07:00-22:00', popular: true },
    { name: 'Janji Jiwa', category: 'cafe', price: 20000, rating: 4.5, distance: 0.5, lat: -6.2010, lng: 106.8300, address: 'Jl. Thamrin 67', hours: '07:00-21:00' },
    { name: 'Starbucks Reserve', category: 'fancy', price: 55000, rating: 4.8, distance: 1.3, lat: -6.1920, lng: 106.8210, address: 'Pacific Place', hours: '08:00-23:00' },
    { name: 'Es Teler 77', category: 'dessert', price: 25000, rating: 4.4, distance: 0.8, lat: -6.2000, lng: 106.8320, address: 'Jl. Sabang 55', hours: '10:00-22:00' },
    { name: 'Gelato Secrets', category: 'dessert', price: 45000, rating: 4.7, distance: 1.6, lat: -6.1880, lng: 106.8150, address: 'Senayan City', hours: '10:00-22:00' },
    { name: 'Martabak SF', category: 'dessert', price: 35000, rating: 4.6, distance: 1.1, lat: -6.2140, lng: 106.8290, address: 'Jl. Agus Salim 88', hours: '15:00-24:00' },
    { name: 'Seblak Jeletet', category: 'spicy', price: 18000, rating: 4.5, distance: 0.6, lat: -6.2110, lng: 106.8350, address: 'Jl. Salemba 23', hours: '11:00-22:00' },
    { name: 'Rica-Rica Manado', category: 'spicy', price: 30000, rating: 4.7, distance: 1.0, lat: -6.2100, lng: 106.8250, address: 'Jl. Wahid Hasyim 67', hours: '11:00-21:00' },
  ];

  const moodOptions = [
    { id: 'comfort', emoji: '🏠', label: 'Comfort', color: '#DCE05C' },
    { id: 'spicy', emoji: '🔥', label: 'Pedes', color: '#F24E82' },
    { id: 'fancy', emoji: '✨', label: 'Fancy', color: '#B8D7D6' },
    { id: 'fast', emoji: '⚡', label: 'Cepet', color: '#DCE05C' },
    { id: 'cafe', emoji: '☕', label: 'Ngopi', color: '#B8D7D6' },
    { id: 'dessert', emoji: '🍦', label: 'Dessert', color: '#F24E82' }
  ];

  const filterRestaurants = () => {
    return restaurantDatabase.filter(resto => {
      const budgetMatch = resto.price <= budget;
      const radiusMatch = resto.distance <= radius;
      const moodMatch = mood.length === 0 || mood.includes(resto.category);
      return budgetMatch && radiusMatch && moodMatch;
    });
  };

  const panicMode = () => {
    const nearbyRestos = restaurantDatabase.filter(r => r.distance <= 1);
    if (nearbyRestos.length === 0) return;
    const random = nearbyRestos[Math.floor(Math.random() * nearbyRestos.length)];
    setResult(random);
    addToHistory(random);
    setScreen('result');
  };

  const addToHistory = (resto) => {
    setHistory(prev => [resto, ...prev.slice(0, 9)]);
    setStats(prev => ({ ...prev, totalSpins: prev.totalSpins + 1 }));
  };

  const toggleFavorite = (resto) => {
    setFavorites(prev => {
      const exists = prev.find(f => f.name === resto.name);
      if (exists) {
        return prev.filter(f => f.name !== resto.name);
      }
      return [...prev, resto];
    });
  };

  const isFavorite = (resto) => favorites.some(f => f.name === resto.name);

  const startHold = () => {
    setIsHolding(true);
    setSpinProgress(0);
    
    holdTimerRef.current = setInterval(() => {
      setSpinProgress(prev => {
        if (prev >= 100) {
          clearInterval(holdTimerRef.current);
          executeSpin();
          return 100;
        }
        return prev + 6.67;
      });
    }, 100);
  };

  const stopHold = () => {
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current);
      setSpinProgress(0);
      setIsHolding(false);
    }
  };

  const executeSpin = () => {
    const filtered = filterRestaurants();
    if (filtered.length === 0) {
      alert('Gak ada resto yang cocok! Coba ganti filter 😅');
      setIsHolding(false);
      setSpinProgress(0);
      return;
    }

    setIsSpinning(true);
    setScreen('spinning');
    
    let counter = 0;
    const interval = setInterval(() => {
      const randomResto = filtered[Math.floor(Math.random() * filtered.length)];
      setSlotText(randomResto.name);
      counter++;
      
      if (counter > 15) {
        clearInterval(interval);
        const finalResult = filtered[Math.floor(Math.random() * filtered.length)];
        setResult(finalResult);
        addToHistory(finalResult);
        setIsSpinning(false);
        setIsHolding(false);
        setSpinProgress(0);
        setTimeout(() => setScreen('result'), 300);
      }
    }, 100);
  };

  const toggleMood = (moodId) => {
    setMood(prev => 
      prev.includes(moodId) 
        ? prev.filter(m => m !== moodId)
        : [...prev, moodId]
    );
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);
  };

  const openMaps = () => {
    if (result) {
      window.open(`https://www.google.com/maps/search/?api=1&query=${result.lat},${result.lng}`, '_blank');
    }
  };

  // Landing Page - Improved Layout
  if (screen === 'landing') {
    return (
      <div className="min-h-screen relative overflow-hidden flex items-center justify-center" style={{backgroundColor: '#FDFBF7'}}>
        {/* Smaller decorative stars */}
        <div className="absolute top-6 left-6 text-3xl animate-pulse" style={{color: '#DCE05C'}}>✦</div>
        <div className="absolute top-8 right-8 text-2xl animate-bounce" style={{color: '#F24E82'}}>★</div>
        <div className="absolute bottom-8 left-8 text-2xl" style={{color: '#B8D7D6'}}>✦</div>
        <div className="absolute bottom-10 right-10 text-3xl" style={{color: '#DCE05C'}}>★</div>

        <div className="text-center max-w-lg px-6">
          {/* Smaller, cleaner logo */}
          <h1 className="text-5xl md:text-6xl font-black mb-3 leading-tight" style={{
            fontFamily: 'Georgia, serif',
            color: '#D93815'
          }}>
            SATSET-BATBET
          </h1>
          
          <p className="text-lg font-bold mb-6" style={{color: '#D93815'}}>
            mau makan gausah ribet
          </p>

          {/* Compact rotating text */}
          <div className="mb-8 min-h-[40px] flex items-center justify-center">
            <p className="text-base font-bold transition-all duration-500" style={{color: '#D93815', opacity: 0.8}}>
              {rotatingTexts[currentTextIndex]} 😱
            </p>
          </div>

          {/* Main CTA - Better sized */}
          <button
            onClick={() => setScreen('main')}
            className="text-2xl font-black px-12 py-4 rounded-full border-2 transform hover:scale-105 active:scale-95 transition-all shadow-lg mb-4"
            style={{
              backgroundColor: '#F24E82',
              color: '#FDFBF7',
              borderColor: '#D93815'
            }}
          >
            MULAI! 🎲
          </button>

          {/* Smaller info text */}
          <p className="text-xs opacity-60" style={{color: '#D93815'}}>
            Tahan tombol • Gratis • No login
          </p>

          {/* Stats Preview */}
          {stats.totalSpins > 0 && (
            <div className="mt-6 flex justify-center gap-4 text-sm">
              <div className="px-4 py-2 rounded-full" style={{backgroundColor: '#DCE05C'}}>
                <span className="font-bold" style={{color: '#D93815'}}>🎯 {stats.totalSpins} Spins</span>
              </div>
              <div className="px-4 py-2 rounded-full" style={{backgroundColor: '#B8D7D6'}}>
                <span className="font-bold" style={{color: '#D93815'}}>❤️ {favorites.length} Favs</span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Main Screen - Improved Layout
  if (screen === 'main') {
    return (
      <div className="min-h-screen flex flex-col" style={{backgroundColor: '#FDFBF7'}}>
        {/* Compact Header */}
        <div className="p-4 flex items-center justify-between border-b-2" style={{borderColor: '#D93815'}}>
          <h2 className="text-xl font-black" style={{color: '#D93815'}}>
            SATSET-BATBET
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="p-2 rounded-full border-2"
              style={{
                backgroundColor: showHistory ? '#DCE05C' : '#FDFBF7',
                borderColor: '#D93815',
                color: '#D93815'
              }}
            >
              <Clock size={20} />
            </button>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 rounded-full border-2"
              style={{
                backgroundColor: showFilters ? '#DCE05C' : '#FDFBF7',
                borderColor: '#D93815',
                color: '#D93815'
              }}
            >
              <Filter size={20} />
            </button>
          </div>
        </div>

        {/* History Panel */}
        {showHistory && history.length > 0 && (
          <div className="p-4 border-b-2 max-h-40 overflow-y-auto" style={{
            backgroundColor: '#F24E82',
            borderColor: '#D93815'
          }}>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-black" style={{color: '#FDFBF7'}}>📜 History</h3>
              <button onClick={() => setShowHistory(false)}>
                <X size={16} style={{color: '#FDFBF7'}} />
              </button>
            </div>
            <div className="flex gap-2 flex-wrap">
              {history.slice(0, 5).map((item, i) => (
                <div key={i} className="text-xs px-3 py-1 rounded-full" style={{backgroundColor: '#FDFBF7', color: '#D93815'}}>
                  {item.emoji} {item.name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Compact Filters */}
        {showFilters && (
          <div className="p-4 border-b-2" style={{
            backgroundColor: '#B8D7D6',
            borderColor: '#D93815'
          }}>
            {/* Budget */}
            <div className="mb-4">
              <label className="block text-sm font-black mb-2" style={{color: '#D93815'}}>
                💰 Max {formatPrice(budget)}
              </label>
              <input
                type="range"
                min="10000"
                max="100000"
                step="5000"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{backgroundColor: '#D93815'}}
              />
            </div>

            {/* Radius */}
            <div className="mb-4">
              <label className="block text-sm font-black mb-2" style={{color: '#D93815'}}>
                📍 Radius {radius}km
              </label>
              <input
                type="range"
                min="0.5"
                max="5"
                step="0.5"
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{backgroundColor: '#D93815'}}
              />
            </div>

            {/* Mood - Compact */}
            <div>
              <label className="block text-sm font-black mb-2" style={{color: '#D93815'}}>
                😋 Mood
              </label>
              <div className="grid grid-cols-3 gap-2">
                {moodOptions.map(option => (
                  <button
                    key={option.id}
                    onClick={() => toggleMood(option.id)}
                    className="p-2 text-sm rounded-xl border-2 transition-all"
                    style={{
                      backgroundColor: mood.includes(option.id) ? option.color : '#FDFBF7',
                      borderColor: '#D93815',
                      color: '#D93815',
                      opacity: mood.includes(option.id) ? 1 : 0.6
                    }}
                  >
                    <div className="text-xl">{option.emoji}</div>
                    <div className="text-xs font-bold">{option.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Compact Stage */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center">
            <div className="text-6xl mb-4">🎰</div>
            <p className="text-lg font-bold mb-2" style={{color: '#D93815'}}>
              Siap random makanan?
            </p>
            <p className="text-sm opacity-70" style={{color: '#D93815'}}>
              Tahan tombol sampai penuh!
            </p>
          </div>
        </div>

        {/* Compact Bottom Controls */}
        <div className="p-4 border-t-2" style={{borderColor: '#D93815'}}>
          {spinProgress > 0 && (
            <div className="mb-3 h-2 rounded-full border-2 overflow-hidden" style={{borderColor: '#D93815'}}>
              <div 
                className="h-full transition-all duration-100"
                style={{
                  width: `${spinProgress}%`,
                  backgroundColor: '#F24E82'
                }}
              />
            </div>
          )}

          <button
            onMouseDown={startHold}
            onMouseUp={stopHold}
            onMouseLeave={stopHold}
            onTouchStart={startHold}
            onTouchEnd={stopHold}
            disabled={isSpinning}
            className="w-full text-2xl font-black py-5 rounded-full border-2 transform active:scale-95 transition-all disabled:opacity-50"
            style={{
              backgroundColor: isHolding ? '#DCE05C' : '#F24E82',
              color: '#FDFBF7',
              borderColor: '#D93815'
            }}
          >
            {isHolding ? '⚡ GAS!' : '🎲 TAHAN!'}
          </button>

          <button
            onClick={panicMode}
            className="w-full mt-2 text-xs font-bold py-2 rounded-full border-2 hover:scale-105 transition-all"
            style={{
              backgroundColor: '#FDFBF7',
              color: '#D93815',
              borderColor: '#D93815'
            }}
          >
            🆘 PANIC (Terdekat!)
          </button>
        </div>
      </div>
    );
  }

  // Spinning Screen - Compact
  if (screen === 'spinning') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{backgroundColor: '#FDFBF7'}}>
        <div className="text-center max-w-md w-full">
          <div className="text-6xl mb-6 animate-spin">🎰</div>
          <div className="mb-6 p-6 rounded-2xl border-2" style={{
            backgroundColor: '#DCE05C',
            borderColor: '#D93815'
          }}>
            <div className="text-3xl font-black animate-pulse" style={{color: '#D93815'}}>
              {slotText}
            </div>
          </div>
          <p className="text-lg font-bold" style={{color: '#D93815'}}>
            Nyari...
          </p>
        </div>
      </div>
    );
  }

  // Result Screen - Improved
  if (screen === 'result' && result) {
    return (
      <div className="min-h-screen p-4" style={{backgroundColor: '#FDFBF7'}}>
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-4">
            <div className="text-5xl mb-2">🎉</div>
            <h2 className="text-3xl font-black" style={{color: '#D93815'}}>
              DAPET!
            </h2>
          </div>

          <div className="rounded-2xl border-2 p-6 mb-4" style={{
            backgroundColor: '#DCE05C',
            borderColor: '#D93815'
          }}>
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-2xl font-black" style={{color: '#D93815'}}>
                {result.name}
              </h3>
              <button
                onClick={() => toggleFavorite(result)}
                className="p-2"
              >
                <Heart 
                  size={24}
                  style={{color: '#F24E82'}}
                  fill={isFavorite(result) ? '#F24E82' : 'none'}
                />
              </button>
            </div>

            {result.popular && (
              <div className="inline-block px-3 py-1 rounded-full mb-3 text-xs font-bold" style={{backgroundColor: '#F24E82', color: '#FDFBF7'}}>
                🔥 POPULAR
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-xl p-3" style={{backgroundColor: '#F24E82'}}>
                <div className="text-xs font-bold" style={{color: '#FDFBF7'}}>HARGA</div>
                <div className="text-lg font-black" style={{color: '#FDFBF7'}}>{formatPrice(result.price)}</div>
              </div>
              <div className="rounded-xl p-3" style={{backgroundColor: '#B8D7D6'}}>
                <div className="text-xs font-bold" style={{color: '#D93815'}}>RATING</div>
                <div className="text-lg font-black" style={{color: '#D93815'}}>⭐ {result.rating}</div>
              </div>
              <div className="rounded-xl p-3" style={{backgroundColor: '#B8D7D6'}}>
                <div className="text-xs font-bold" style={{color: '#D93815'}}>JARAK</div>
                <div className="text-lg font-black" style={{color: '#D93815'}}>📍 {result.distance}km</div>
              </div>
              <div className="rounded-xl p-3" style={{backgroundColor: '#F24E82'}}>
                <div className="text-xs font-bold" style={{color: '#FDFBF7'}}>JAM</div>
                <div className="text-sm font-black" style={{color: '#FDFBF7'}}>{result.hours}</div>
              </div>
            </div>

            <div className="rounded-xl p-3 mb-4" style={{backgroundColor: '#FDFBF7'}}>
              <div className="text-xs font-black mb-1" style={{color: '#D93815'}}>ALAMAT</div>
              <div className="text-sm font-bold" style={{color: '#D93815'}}>{result.address}</div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={openMaps}
                className="text-base font-black py-3 rounded-full border-2 hover:scale-105 transition-all"
                style={{
                  backgroundColor: '#F24E82',
                  color: '#FDFBF7',
                  borderColor: '#D93815'
                }}
              >
                📍 MAPS
              </button>
              <button
                onClick={() => {
                  setScreen('main');
                  setResult(null);
                }}
                className="text-base font-black py-3 rounded-full border-2 hover:scale-105 transition-all"
                style={{
                  backgroundColor: '#FDFBF7',
                  color: '#D93815',
                  borderColor: '#D93815'
                }}
              >
                🔄 LAGI
              </button>
            </div>
          </div>

          <button
            onClick={() => setScreen('landing')}
            className="w-full text-sm font-bold py-3 rounded-full"
            style={{
              backgroundColor: '#B8D7D6',
              color: '#D93815'
            }}
          >
            ← HOME
          </button>
        </div>
      </div>
    );
  }

  return null;
};

export default SATSET;