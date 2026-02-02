import { useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTokens } from './hooks/useTokens';
import { TokenCard } from './components/TokenCard';
import { TokenDetail } from './components/TokenDetail';
import { Footer } from './components/Footer';
import { Skull, Rocket, Zap, Search } from 'lucide-react';

const TokenGrid: React.FC = () => {
  const { data: tokens = [], isLoading } = useTokens(200);
  const [searchQuery, setSearchQuery] = useState('');

  // Sort by supply (highest first), then filter by search
  const filteredTokens = useMemo(() => {
    const sorted = [...tokens].sort(
      (a, b) => Number(b.supply) - Number(a.supply)
    );
    if (!searchQuery.trim()) return sorted;
    const q = searchQuery.toLowerCase();
    return sorted.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q)
    );
  }, [tokens, searchQuery]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Zap className="w-8 h-8 text-purple-400" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <header className="border-b border-gray-800 bg-gray-900/95 sticky top-0 backdrop-blur-sm z-20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link to="/">
              <motion.div
                className="flex items-center gap-2 text-3xl font-bold text-purple-400"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Rocket className="w-10 h-10" />
                <span>TAPASS.FUN</span>
              </motion.div>
            </Link>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-purple-600 px-6 py-2 rounded-full font-bold hover:bg-purple-500 transition-colors"
            >
              <Skull className="w-5 h-5" />
              Connect Wallet
            </motion.button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 flex-1">
        {/* Token count + Search */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
        >
          <div className="flex items-center gap-3">
            <motion.div
              className="text-4xl font-bold text-purple-400"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              {filteredTokens.length}
            </motion.div>
            <div>
              <div className="text-lg font-bold text-white">Taproot Assets</div>
              <div className="text-sm text-gray-500">
                from Lightning Finance universe
              </div>
            </div>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search tokens by name or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-800/80 border border-gray-700 rounded-xl pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition-colors"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredTokens.map((token) => (
            <TokenCard key={token.id} tokenInfo={token} />
          ))}
        </motion.div>

        {filteredTokens.length === 0 && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-500 text-xl">No tokens found</p>
            <p className="text-gray-600 text-sm mt-2">
              Try a different search term
            </p>
          </motion.div>
        )}

        <motion.div
          className="fixed bottom-4 right-4 flex items-center gap-2 text-sm bg-purple-600/90 backdrop-blur-sm px-4 py-2 rounded-full"
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, 2, -2, 0],
          }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <Zap className="w-4 h-4" />
          {tokens.length} Tokens Live
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TokenGrid />} />
        <Route path="/token/:id" element={<TokenDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
