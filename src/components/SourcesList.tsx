/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { sources } from '../data';
import { Search, Link, BookOpen, ExternalLink, Clipboard, Check } from 'lucide-react';

export default function SourcesList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const filteredSources = sources.filter(src =>
    src.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    src.url.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const copyToClipboard = (url: string, id: number) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="py-16 bg-[#0a0a0b] text-white border-b border-zinc-900" id="sources">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-800 pb-8 mb-10 gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-mono uppercase">
              <BookOpen className="w-3.5 h-3.5" />
              Архив Доказательств
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white font-sans">
              Источники & Библиография (Works Cited)
            </h2>
            <p className="text-sm text-zinc-400 max-w-2xl font-sans">
              Полный реестр из 25 верифицированных источников, новостных агентств и аналитических докладов, использованных для составления данной аналитической справки.
            </p>
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              id="input-search-sources"
              placeholder="Поиск источников..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 rounded-xl border border-zinc-800 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 font-sans transition-all"
            />
          </div>
        </div>

        {/* Directory List with anims */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredSources.map((src, index) => {
              const isCopied = copiedId === src.id;

              return (
                <motion.div
                  key={src.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="p-5 bg-zinc-900 hover:bg-zinc-900/80 border border-zinc-800 rounded-2xl flex items-start gap-4 justify-between transition-all group"
                >
                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-zinc-850 border border-zinc-800 text-zinc-400 text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                        {src.id}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500 truncate max-w-[200px] sm:max-w-xs">
                        {src.url.replace('https://', '').split('/')[0]}
                      </span>
                    </div>
                    
                    <h4 className="text-xs sm:text-sm font-bold text-zinc-200 group-hover:text-white transition-colors font-sans leading-snug line-clamp-2">
                      {src.title}
                    </h4>
                    
                    <div className="text-[10px] text-zinc-500 font-mono truncate max-w-full block hover:text-zinc-400 transition-colors">
                      {src.url}
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex flex-col sm:flex-row items-center gap-2 shrink-0 self-center sm:self-start">
                    <button
                      id={`btn-copy-src-${src.id}`}
                      onClick={() => copyToClipboard(src.url, src.id)}
                      className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                        isCopied
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                          : 'bg-zinc-950 border-zinc-800 hover:bg-zinc-900 text-zinc-500 hover:text-zinc-300'
                      }`}
                      title="Копировать URL"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Clipboard className="w-3.5 h-3.5" />}
                    </button>
                    <a
                      id={`link-ext-src-${src.id}`}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:bg-zinc-900 text-zinc-500 hover:text-zinc-300 transition-all"
                      title="Открыть оригинал"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredSources.length === 0 && (
            <div className="col-span-2 text-center py-12 bg-zinc-900 border border-zinc-800 rounded-3xl text-zinc-500 italic font-sans">
              Источников, удовлетворяющих запросу «{searchQuery}», не найдено. Попробуйте изменить параметры поиска.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

