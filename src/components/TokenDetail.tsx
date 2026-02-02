import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTokens, useTokenDetails } from '../hooks/useTokens';
import { ArrowLeft, Rocket, Boxes, Hash, FileCode, Clock, Zap, Fingerprint } from 'lucide-react';
import { formatSupply, truncateId } from '../lib/format';

export const TokenDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const decodedId = id ? decodeURIComponent(id) : '';

  const { data: tokens = [] } = useTokens(200);
  const { data: details, isLoading: detailsLoading, isError } = useTokenDetails(decodedId);

  const tokenInfo = tokens.find((t) => t.id === decodedId);
  const leaf = details?.leaves?.[0];
  const genesis = leaf?.asset?.asset_genesis;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/95 sticky top-0 backdrop-blur-sm z-20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-full text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </motion.button>
            </Link>
            <motion.div
              className="flex items-center gap-2 text-2xl font-bold text-purple-400"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Rocket className="w-8 h-8" />
              <span>{tokenInfo?.name || genesis?.name || "Loading..."}</span>
            </motion.div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 flex-1">
        {detailsLoading && (
          <div className="flex items-center justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <Zap className="w-8 h-8 text-purple-400" />
            </motion.div>
          </div>
        )}

        {isError && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <p className="text-red-400 text-xl">Failed to load token details</p>
            <p className="text-gray-500 mt-2">The universe API might be having a bad day</p>
          </motion.div>
        )}

        {!detailsLoading && !isError && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 max-w-4xl mx-auto"
          >
            {/* Token Overview Card */}
            <motion.div
              className="bg-gray-800/50 rounded-2xl p-8 border-2 border-gray-700"
              whileHover={{ borderColor: "rgb(234, 179, 8)" }}
            >
              <div className="flex items-center gap-4 mb-6">
                <motion.div
                  className="p-3 bg-purple-600/20 rounded-xl"
                  animate={{
                    rotate: [0, -180, 720, 360],
                    scale: [1, 1.3, 0.8, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <Rocket className="w-10 h-10 text-purple-400" />
                </motion.div>
                <div>
                  <h1 className="text-3xl font-bold text-white">
                    {tokenInfo?.name || genesis?.name || "Unknown Token"}
                  </h1>
                  <p className="text-gray-400 font-mono text-sm mt-1">
                    {truncateId(decodedId, 12)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Supply */}
                <motion.div
                  className="bg-gray-900/50 p-4 rounded-xl"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <Boxes className="w-4 h-4" />
                    <span className="text-sm">Total Supply</span>
                  </div>
                  <div className="text-2xl font-mono font-bold text-white">
                    {tokenInfo ? formatSupply(Number(tokenInfo.supply)) : "—"}
                  </div>
                  {tokenInfo && (
                    <div className="text-xs text-gray-500 font-mono mt-1">
                      {Number(tokenInfo.supply).toLocaleString()} units
                    </div>
                  )}
                </motion.div>

                {/* Asset Type */}
                {genesis && (
                  <motion.div
                    className="bg-gray-900/50 p-4 rounded-xl"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                      <FileCode className="w-4 h-4" />
                      <span className="text-sm">Asset Type</span>
                    </div>
                    <div className="text-lg font-bold text-white">
                      {genesis.asset_type === "COLLECTIBLE" ? "Collectible (NFT)" : "Normal"}
                    </div>
                  </motion.div>
                )}

                {/* Version */}
                {leaf?.asset?.version && (
                  <motion.div
                    className="bg-gray-900/50 p-4 rounded-xl"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">Version</span>
                    </div>
                    <div className="text-lg font-bold text-white">
                      {leaf.asset.version}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Genesis Details */}
            {genesis && (
              <motion.div
                className="bg-gray-800/50 rounded-2xl p-8 border-2 border-gray-700"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-xl font-bold text-purple-400 mb-4 flex items-center gap-2">
                  <Fingerprint className="w-5 h-5" />
                  Genesis Details
                </h2>
                <div className="space-y-3">
                  <DetailRow label="Genesis Point" value={genesis.genesis_point} mono />
                  <DetailRow label="Asset ID" value={genesis.asset_id} mono />
                  <DetailRow label="Meta Hash" value={genesis.meta_hash} mono />
                  <DetailRow label="Output Index" value={String(genesis.output_index)} />
                  <DetailRow label="Name" value={genesis.name} />
                </div>
              </motion.div>
            )}

            {/* Issuance Info */}
            {leaf?.asset && (
              <motion.div
                className="bg-gray-800/50 rounded-2xl p-8 border-2 border-gray-700"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-xl font-bold text-purple-400 mb-4 flex items-center gap-2">
                  <Hash className="w-5 h-5" />
                  Issuance Info
                </h2>
                <div className="space-y-3">
                  <DetailRow label="Amount" value={Number(leaf.asset.amount).toLocaleString()} />
                  <DetailRow label="Script Version" value={String(leaf.asset.script_version)} />
                  <DetailRow label="Script Key" value={leaf.asset.script_key} mono />
                  <DetailRow label="Is Spent" value={leaf.asset.is_spent ? "Yes" : "No"} />
                  {leaf.asset.asset_group && (
                    <>
                      <DetailRow label="Group Key (raw)" value={leaf.asset.asset_group.raw_group_key} mono />
                      <DetailRow label="Group Key (tweaked)" value={leaf.asset.asset_group.tweaked_group_key} mono />
                    </>
                  )}
                </div>
              </motion.div>
            )}

            {/* Mock Price Chart Placeholder */}
            <motion.div
              className="bg-gray-800/50 rounded-2xl p-8 border-2 border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-xl font-bold text-purple-400 mb-4">Price Chart</h2>
              <div className="relative h-48 bg-gray-900/50 rounded-xl overflow-hidden">
                {/* Animated placeholder bars */}
                <div className="absolute inset-0 flex items-end justify-around px-2 pb-2 gap-1">
                  {Array.from({ length: 30 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 bg-purple-600/40 rounded-t"
                      initial={{ height: "20%" }}
                      animate={{
                        height: [`${20 + Math.random() * 60}%`, `${20 + Math.random() * 60}%`, `${20 + Math.random() * 60}%`],
                      }}
                      transition={{
                        duration: 2 + Math.random() * 3,
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: i * 0.05,
                      }}
                    />
                  ))}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-gray-500 text-sm bg-gray-900/80 px-4 py-2 rounded-full">
                    No real price data yet — coming soon™
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Multiple leaves */}
            {details && details.leaves && details.leaves.length > 1 && (
              <motion.div
                className="bg-gray-800/50 rounded-2xl p-8 border-2 border-gray-700"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h2 className="text-xl font-bold text-purple-400 mb-4">
                  All Issuances ({details.leaves.length})
                </h2>
                <div className="space-y-3">
                  {details.leaves.map((l, i) => (
                    <div key={i} className="bg-gray-900/50 p-4 rounded-xl">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Issuance #{i + 1}</span>
                        <span className="text-white font-mono">
                          {Number(l.asset.amount).toLocaleString()} units
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 font-mono mt-1">
                        {truncateId(l.asset.script_key, 10)}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </main>
    </div>
  );
};

interface DetailRowProps {
  label: string;
  value: string;
  mono?: boolean;
}

const DetailRow: React.FC<DetailRowProps> = ({ label, value, mono = false }) => (
  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
    <span className="text-gray-400 text-sm min-w-[140px]">{label}</span>
    <span
      className={`text-white text-sm break-all ${mono ? "font-mono" : ""}`}
    >
      {value}
    </span>
  </div>
);
