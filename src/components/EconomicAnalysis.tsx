/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Fuel, TrendingUp, ShieldAlert, FileSpreadsheet, Activity } from 'lucide-react';
import { fuelStats, ECONOMIC_TEXT } from '../data';

export default function EconomicAnalysis() {
  return (
    <section className="py-16 bg-[#0a0a0b] text-white border-b border-zinc-900" id="economic-fuel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider">
              <Activity className="w-3.5 h-3.5" />
              Экономический фактор давления
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Топливный транзит: Беларусь как тыловой резервуар РФ
            </h2>
            <p className="text-zinc-400 leading-relaxed text-sm sm:text-base font-sans">
              {ECONOMIC_TEXT}
            </p>
          </div>
          <div className="lg:col-span-6 bg-zinc-900 rounded-3xl p-6 border border-zinc-800 text-white shadow-xl">
            <div className="flex items-center gap-3 border-b border-zinc-850 pb-4 mb-4">
              <div className="p-2.5 rounded-lg bg-blue-950/40 text-blue-400 border border-blue-800/30">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold font-sans">Официальное предупреждение Киева</h4>
                <p className="text-xs text-zinc-500 font-mono">Директива СНБО Украины • Июнь 2026</p>
              </div>
            </div>
            <blockquote className="text-sm italic text-zinc-300 leading-relaxed font-sans">
              «Любое содействие снабжению топливом вооруженных сил агрессора, ведущих боевые действия на нашей земле, лишает Беларусь нейтрального статуса и делает её законной целью для высокоточных ударов возмездия.»
            </blockquote>
          </div>
        </div>

        {/* Visual Cards and Growth Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {fuelStats.map((stat, idx) => {
            const isBenzin = stat.type.toLowerCase().includes('бензин');
            const multiplier = isBenzin ? 13 : 3;

            return (
              <motion.div
                key={stat.type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-800 shadow-sm relative overflow-hidden group hover:border-zinc-750 transition-all duration-300"
              >
                {/* Background glow card */}
                <div className={`absolute -right-12 -bottom-12 w-48 h-48 rounded-full blur-3xl opacity-5 transition-opacity group-hover:opacity-10 pointer-events-none ${
                  isBenzin ? 'bg-blue-500' : 'bg-indigo-500'
                }`} />

                <div className="flex justify-between items-start mb-6">
                  <div className="space-y-1">
                    <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 flex items-center gap-1">
                      <Fuel className="w-3.5 h-3.5 text-blue-400" />
                      Нефтепродукты из РБ в РФ (2026)
                    </div>
                    <h3 className="text-2xl font-bold text-white font-sans">{stat.type}</h3>
                  </div>
                  
                  {/* Huge Multiplier Label */}
                  <div className={`px-4 py-2 rounded-xl text-sm font-extrabold font-mono flex items-center gap-1.5 ${
                    isBenzin ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                  }`}>
                    <TrendingUp className="w-4 h-4" />
                    {stat.increase}
                  </div>
                </div>

                {/* Animated Bar Visual */}
                <div className="space-y-4 mb-6">
                  <div>
                    <div className="flex justify-between text-xs text-zinc-500 font-mono mb-1.5">
                      <span>Базовый объём (2025 г.)</span>
                      <span>1.0x (Норма)</span>
                    </div>
                    <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-zinc-700 w-[10%] rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-zinc-300 font-bold font-mono mb-1.5">
                      <span>Поставки в 2026 г. (Январь — Май)</span>
                      <span className={isBenzin ? 'text-blue-400' : 'text-indigo-400'}>
                        {multiplier}.0x от базы
                      </span>
                    </div>
                    <div className="h-3.5 bg-zinc-800 rounded-full overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: isBenzin ? '100%' : '30%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className={`h-full rounded-full relative ${
                          isBenzin 
                            ? 'bg-gradient-to-r from-blue-500 to-indigo-500' 
                            : 'bg-gradient-to-r from-indigo-500 to-indigo-600'
                        }`}
                      >
                        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" />
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Impact Info */}
                <div className="space-y-3 pt-4 border-t border-zinc-800">
                  <div className="flex items-start gap-2.5">
                    <span className="p-1 rounded bg-zinc-850 text-zinc-400 mt-0.5">
                      <FileSpreadsheet className="w-4 h-4" />
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-zinc-200 font-sans">Влияние на боеспособность ВС РФ</h4>
                      <p className="text-xs text-zinc-400 font-medium font-sans mt-0.5">{stat.impact}</p>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed pt-1 pl-7 font-sans">
                    {stat.description}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
