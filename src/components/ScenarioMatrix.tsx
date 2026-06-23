/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { scenarios, incentives, SCENARIOS_MATRIX_TEXT, WAR_PEACE_PROBABILITY_TEXT } from '../data';
import { ShieldCheck, ShieldAlert, Sparkles, AlertTriangle, TrendingUp, HelpCircle, ArrowRight, Zap, Target, Radio } from 'lucide-react';

export default function ScenarioMatrix() {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('A');
  const [showIncentivesTab, setShowIncentivesTab] = useState<boolean>(false);
  const [activeIncentiveParty, setActiveIncentiveParty] = useState<string>('Украина');

  const selectedScenario = scenarios.find(s => s.id === selectedScenarioId) || scenarios[0];

  // Helper values for dynamic meters in simulator
  const getSimulatedMeters = (scenarioId: string) => {
    switch (scenarioId) {
      case 'A':
        return { tension: 35, warRisk: 5, kremlinPower: 65, ukrSafety: 85 };
      case 'B':
        return { tension: 70, warRisk: 15, kremlinPower: 80, ukrSafety: 90 };
      case 'C':
        return { tension: 95, warRisk: 60, kremlinPower: 95, ukrSafety: 40 };
      case 'D':
        return { tension: 90, warRisk: 45, kremlinPower: 30, ukrSafety: 95 };
      default:
        return { tension: 50, warRisk: 10, kremlinPower: 50, ukrSafety: 50 };
    }
  };

  const meters = getSimulatedMeters(selectedScenarioId);

  return (
    <section className="py-16 bg-[#0a0a0b] text-white border-b border-zinc-900" id="scenario-matrix">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-mono uppercase">
            <Zap className="w-3.5 h-3.5 text-blue-400 animate-bounce" />
            Прогнозирование & Моделирование
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mt-3 font-sans">
            Сценарная Матрица и Стратегический Баланс
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            {SCENARIOS_MATRIX_TEXT}
          </p>
        </div>

        {/* Tab Selection: Scenarios vs Incentives */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1 bg-zinc-900 rounded-2xl border border-zinc-800">
            <button
              id="btn-tab-scenarios"
              onClick={() => setShowIncentivesTab(false)}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-sm font-bold font-sans transition-all cursor-pointer ${
                !showIncentivesTab
                  ? 'bg-[#0a0a0b] text-white border border-zinc-800 shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Сценарная Матрица (26 июня)
            </button>
            <button
              id="btn-tab-incentives"
              onClick={() => setShowIncentivesTab(true)}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-sm font-bold font-sans transition-all cursor-pointer ${
                showIncentivesTab
                  ? 'bg-[#0a0a0b] text-white border border-zinc-800 shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Баланс Стимулов Сторон
            </button>
          </div>
        </div>

        {!showIncentivesTab ? (
          /* SECTION A: SCENARIO MATRIX INTERACTIVE BOARD */
          <div className="space-y-8">
            
            {/* Horizontal Scenario Selection Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {scenarios.map(s => {
                const isActive = s.id === selectedScenarioId;
                const progressColor = 
                  s.color === 'emerald' ? 'bg-emerald-500' :
                  s.color === 'amber' ? 'bg-amber-500' :
                  s.color === 'rose' ? 'bg-rose-500' : 'bg-red-500';

                return (
                  <button
                    key={s.id}
                    id={`btn-scenario-${s.id}`}
                    onClick={() => setSelectedScenarioId(s.id)}
                    className={`text-left p-5 rounded-3xl border transition-all relative overflow-hidden group cursor-pointer ${
                      isActive
                        ? 'bg-zinc-900 border-blue-600 shadow-lg shadow-blue-500/5 scale-[1.01] ring-1 ring-blue-600'
                        : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 shadow-xs'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-mono font-extrabold ${
                        isActive ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-zinc-500'
                      }`}>
                        {s.id}
                      </span>
                      <div className="text-right">
                        <span className="text-xs font-mono text-zinc-500">Вероятность</span>
                        <div className="text-lg font-extrabold font-mono text-blue-400 leading-none mt-0.5">
                          {s.probability}%
                        </div>
                      </div>
                    </div>

                    <h3 className="text-xs sm:text-sm font-bold text-zinc-200 font-sans line-clamp-2 leading-tight">
                      {s.name.split(': ')[1]}
                    </h3>

                    {/* Progress line */}
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full mt-4 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${s.probability}%` }}
                        className={`h-full rounded-full ${progressColor}`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Split Panel: Left details, Right simulated outcome indicators */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Detailed Explanation Panel (7 cols) */}
              <div className="lg:col-span-7 bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-800 shadow-sm space-y-6 min-h-[400px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedScenarioId}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 uppercase tracking-wider mb-1">
                        <span>Детализированный Прогноз</span>
                        <span>•</span>
                        <span className="font-extrabold text-blue-400">Сценарий {selectedScenario.id}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white font-sans leading-tight">
                        {selectedScenario.name}
                      </h3>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-[#0a0a0b] p-4 rounded-2xl border border-zinc-800">
                        <h4 className="text-xs font-mono font-bold text-blue-400 uppercase flex items-center gap-1.5">
                          <Radio className="w-3.5 h-3.5" />
                          Технический Механизм Реализации
                        </h4>
                        <p className="text-sm text-zinc-300 mt-1.5 font-sans leading-relaxed">
                          {selectedScenario.mechanism}
                        </p>
                      </div>

                      <div className="bg-[#0a0a0b] p-4 rounded-2xl border border-zinc-800">
                        <h4 className="text-xs font-mono font-bold text-blue-400 uppercase flex items-center gap-1.5">
                          <Target className="w-3.5 h-3.5" />
                          Долгосрочные последствия для региона
                        </h4>
                        <p className="text-sm text-zinc-300 mt-1.5 font-sans leading-relaxed">
                          {selectedScenario.consequences}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase mb-1.5">Подробное обоснование вероятности</h4>
                      <p className="text-xs sm:text-sm text-zinc-400 font-medium font-sans leading-relaxed">
                        {selectedScenario.details}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Dynamic Projection Simulator Meter Panel (5 cols) */}
              <div className="lg:col-span-5 bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-800 text-white shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 border-b border-zinc-800 pb-4 mb-6">
                    <div className="p-2.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-xl">
                      <HelpCircle className="w-5 h-5 animate-spin" style={{ animationDuration: '8s' }} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold font-sans">Симулятор Региональных Показателей</h4>
                      <p className="text-[10px] text-zinc-500 font-mono">Прогноз влияния Сценария {selectedScenarioId}</p>
                    </div>
                  </div>

                  {/* Meters List */}
                  <div className="space-y-6">
                    {/* Tension */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-zinc-400">Градус Регионального Напряжения</span>
                        <span className="font-bold text-blue-400">{meters.tension}%</span>
                      </div>
                      <div className="h-2 bg-[#0a0a0b] rounded-full overflow-hidden">
                        <motion.div
                          animate={{ width: `${meters.tension}%` }}
                          className="h-full bg-blue-500 rounded-full"
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>

                    {/* War Risk */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-zinc-400">Риск суверенной наземной войны РБ</span>
                        <span className="font-bold text-red-400">{meters.warRisk}%</span>
                      </div>
                      <div className="h-2 bg-[#0a0a0b] rounded-full overflow-hidden">
                        <motion.div
                          animate={{ width: `${meters.warRisk}%` }}
                          className="h-full bg-red-500 rounded-full"
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>

                    {/* Kremlin Influence */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-zinc-400">Контроль Кремля над территорией РБ</span>
                        <span className="font-bold text-indigo-400">{meters.kremlinPower}%</span>
                      </div>
                      <div className="h-2 bg-[#0a0a0b] rounded-full overflow-hidden">
                        <motion.div
                          animate={{ width: `${meters.kremlinPower}%` }}
                          className="h-full bg-indigo-500 rounded-full"
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>

                    {/* Ukraine Safety */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-zinc-400">Безопасность граждан Украины на севере</span>
                        <span className="font-bold text-emerald-400">{meters.ukrSafety}%</span>
                      </div>
                      <div className="h-2 bg-[#0a0a0b] rounded-full overflow-hidden">
                        <motion.div
                          animate={{ width: `${meters.ukrSafety}%` }}
                          className="h-full bg-emerald-500 rounded-full"
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Analysis Conclusion Text */}
                <div className="pt-6 mt-6 border-t border-zinc-800 text-[11px] text-zinc-500 leading-relaxed font-sans">
                  <strong>Примечание аналитика:</strong> {WAR_PEACE_PROBABILITY_TEXT.trim().split('\n\n')[0]}
                </div>

              </div>

            </div>

          </div>
        ) : (
          /* SECTION B: STRATEGIC INCENTIVES BALANCE MATRIX */
          <div className="space-y-8">
            
            {/* Party Selectors */}
            <div className="flex justify-center gap-3">
              {['Украина', 'Беларусь', 'Россия'].map(party => (
                <button
                  key={party}
                  id={`btn-party-${party}`}
                  onClick={() => setActiveIncentiveParty(party)}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-sans transition-all border cursor-pointer ${
                    activeIncentiveParty === party
                      ? 'bg-blue-600 text-white border-blue-500 shadow'
                      : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  {party}
                </button>
              ))}
            </div>

            {/* Dynamic Comparison Cards */}
            <AnimatePresence mode="wait">
              {incentives.map(inc => {
                if (inc.party !== activeIncentiveParty) return null;

                return (
                  <motion.div
                    key={inc.party}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                  >
                    
                    {/* Deterring factors toward peace */}
                    <div className="bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-emerald-950/45 space-y-4">
                      <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
                        <div className="p-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-zinc-200 font-sans">Сдерживающие факторы (в пользу мира)</h4>
                          <p className="text-[10px] text-emerald-500 font-mono">Стабилизирующие стимулы</p>
                        </div>
                      </div>

                      <ul className="space-y-3 pt-2">
                        {inc.peaceFactors.map((factor, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start text-xs sm:text-sm text-zinc-350 leading-relaxed font-sans">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
                            {factor}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Escalation factors */}
                    <div className="bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-red-950/45 space-y-4">
                      <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
                        <div className="p-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl">
                          <ShieldAlert className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-zinc-200 font-sans">Стимулирующие факторы (в пользу эскалации)</h4>
                          <p className="text-[10px] text-red-500 font-mono">Дестабилизирующие стимулы</p>
                        </div>
                      </div>

                      <ul className="space-y-3 pt-2">
                        {inc.escalationFactors.map((factor, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start text-xs sm:text-sm text-zinc-350 leading-relaxed font-sans">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0 mt-2" />
                            {factor}
                          </li>
                        ))}
                      </ul>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>

            <p className="text-xs text-center text-zinc-500 max-w-2xl mx-auto font-sans leading-relaxed">
              * Сравнительные стимулы сторон составлены на основе сводных аналитических докладов за период 15-24 июня 2026 года. Точкой невозврата является дата истечения ультиматума 26 июня 2026 года.
            </p>

          </div>
        )}

      </div>
    </section>
  );
}
