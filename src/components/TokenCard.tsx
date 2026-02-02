import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TokenInfo } from '../types';
import { Rocket, Boxes, Hash, ArrowRight } from 'lucide-react';
import { formatSupply, truncateId } from '../lib/format';

interface TokenCardProps {
  tokenInfo: TokenInfo;
}

export const TokenCard: React.FC<TokenCardProps> = ({ tokenInfo }) => {
  const iconControls = useAnimation();
  const cardControls = useAnimation();
  const supplyControls = useAnimation();

  const [tick, setTick] = useState(0);

  // Periodic animation to keep cards lively — no fake data, just vibes
  useEffect(() => {
    const intervalId = setInterval(() => {
      setTick((t) => t + 1);
    }, 2000 + Math.random() * 6000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (tick === 0) return;

    iconControls.start({
      rotate: [0, -180, 720, 360],
      scale: [1, 1.5, 0.7, 1.2, 1],
      x: [0, -5, 8, -3, 0],
      y: [0, 5, -8, 3, 0],
      transition: { duration: 0.8, ease: "easeOut" },
    });

    cardControls.start({
      scale: [1, 1.02, 0.98, 1.01, 1],
      rotate: [0, -1, 2, -1, 0],
      x: [0, -3, 5, -2, 0],
      filter: ["blur(0px)", "blur(1px)", "blur(0px)", "blur(0.5px)", "blur(0px)"],
      transition: { duration: 0.8, ease: "easeOut" },
    });

    supplyControls.start({
      scale: [1, 1.3, 0.8, 1.1, 1],
      rotate: [0, -2, 3, -1, 0],
      backgroundColor: [
        "rgba(30, 30, 30, 0.5)",
        "rgba(88, 28, 135, 0.6)",
        "rgba(30, 30, 30, 0.5)",
      ],
      transition: { duration: 0.7, ease: "easeOut", times: [0, 0.4, 0.6, 0.8, 1] },
    });
  }, [tick, iconControls, cardControls, supplyControls]);

  return (
    <Link to={`/token/${encodeURIComponent(tokenInfo.id)}`}>
      <motion.div
        className="bg-gray-800/50 rounded-2xl p-6 border-2 border-gray-700 hover:bg-gray-800/70 hover:border-yellow-500 transition-all relative overflow-hidden group cursor-pointer"
        whileHover={{ scale: 1.05 }}
        animate={cardControls}
      >
        {/* Distortion overlay on tick */}
        {tick > 0 && (
          <motion.div
            key={tick}
            className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-yellow-500/20 to-cyan-500/10 mix-blend-overlay"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.7, 0.3, 0.5, 0],
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{ duration: 0.8 }}
          />
        )}

        {/* Hover effect gradient */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-yellow-600/0 via-yellow-600/80 to-yellow-600/0 opacity-0 group-hover:opacity-100"
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1, repeat: Infinity }}
        />

        {/* Token Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.div
              animate={iconControls}
              className="p-2 bg-purple-600/20 rounded-xl"
            >
              <Rocket className="w-6 h-6 text-purple-400" />
            </motion.div>
            <div>
              <h3 className="font-bold text-xl text-white">{tokenInfo.name || "Unknown"}</h3>
              <p className="text-gray-500 text-xs font-mono">{truncateId(tokenInfo.id)}</p>
            </div>
          </div>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 bg-purple-600/30 rounded-xl text-purple-300 z-10"
          >
            <ArrowRight className="w-5 h-5" />
          </motion.div>
        </div>

        {/* Token Stats — real data only */}
        <div className="grid grid-cols-2 gap-4">
          {/* Supply */}
          <motion.div
            className="bg-gray-900/50 p-4 rounded-xl relative overflow-hidden"
            animate={supplyControls}
          >
            <div className="flex items-center gap-2 text-gray-400 mb-1">
              <Boxes className="w-4 h-4" />
              <span className="text-sm">Supply</span>
            </div>
            <div className="text-xl font-mono font-bold text-white">
              {formatSupply(Number(tokenInfo.supply))}
            </div>
          </motion.div>

          {/* Asset ID */}
          <div className="bg-gray-900/50 p-4 rounded-xl">
            <div className="flex items-center gap-2 text-gray-400 mb-1">
              <Hash className="w-4 h-4" />
              <span className="text-sm">Asset ID</span>
            </div>
            <div className="text-sm font-mono text-gray-300 break-all">
              {truncateId(tokenInfo.id, 8)}
            </div>
          </div>

          {/* No market data — honest placeholder */}
          <div className="col-span-2 bg-gray-900/30 p-3 rounded-xl text-center">
            <span className="text-gray-500 text-sm italic">No market data — this is a real Taproot Asset though</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};
