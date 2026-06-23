/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Radio, Target, ShieldAlert, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { CHRONOLOGY_TEXT } from '../data';

interface Tower {
  id: number;
  name: string;
  region: string;
  targetRegion: string;
  x: number;
  y: number;
  height: string;
  status: 'active' | 'jammed' | 'destroyed';
  info: string;
}

export default function InteractiveMap() {
  const [towers, setTowers] = useState<Tower[]>([
    {
      id: 1,
      name: 'Ретранслятор Б-1 (Брестская область)',
      region: 'Брестская область',
      targetRegion: 'Волынская область',
      x: 180,
      y: 130,
      height: '85 м',
      status: 'active',
      info: 'Смонтирован на вышке в 12 км от границы. Корректирует траекторию Shahed на подлёте к Луцку и Ковелю.'
    },
    {
      id: 2,
      name: 'Ретранслятор Б-2 (Припятский заказник)',
      region: 'Брестская область',
      targetRegion: 'Ровенская область',
      x: 360,
      y: 150,
      height: '110 м',
      status: 'active',
      info: 'Замаскирован на гражданской вышке в лесном массиве. Корректирует удары по энергетике Ровно и Сарны.'
    },
    {
      id: 3,
      name: 'Ретранслятор Г-1 (Речицкий узел)',
      region: 'Гомельская область',
      targetRegion: 'Житомирская область',
      x: 540,
      y: 120,
      height: '95 м',
      status: 'active',
      info: 'Расположен на крыше жилой пятиэтажки в приграничном посёлке. Жители используются как живой щит.'
    },
    {
      id: 4,
      name: 'Ретранслятор Г-2 (Добрушский сектор)',
      region: 'Гомельская область',
      targetRegion: 'Черниговское направление',
      x: 690,
      y: 140,
      height: '120 м',
      status: 'active',
      info: 'Мощный передатчик для глубоких ударов. Обеспечивает резервный канал связи при активной работе РЭБ.'
    }
  ]);

  const [activeTower, setActiveTower] = useState<number | null>(null);
  const [simulationMode, setSimulationMode] = useState<'normal' | 'ew' | 'kinetic'>('normal');

  const handleEwSimulation = () => {
    setSimulationMode('ew');
    setTowers(prev =>
      prev.map(t => ({ ...t, status: 'jammed' }))
    );
  };

  const handleKineticSimulation = () => {
    setSimulationMode('kinetic');
    setTowers(prev =>
      prev.map(t => ({ ...t, status: 'destroyed' }))
    );
  };

  const resetSimulation = () => {
    setSimulationMode('normal');
    setTowers(prev =>
      prev.map(t => ({ ...t, status: 'active' }))
    );
    setActiveTower(null);
  };

  return (
    <section className="py-16 bg-[#0a0a0b] text-white border-b border-zinc-900" id="interactive-map">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-mono uppercase mb-4">
            <Radio className="w-3.5 h-3.5 text-blue-500" />
            Интерактивный Радиоэлектронный Контроль
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Хронология и Интерактивная Карта Конфликта
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Ознакомьтесь с генезисом кризиса и симулируйте ответные шаги ВСУ по нейтрализации пограничных передатчиков.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Text & Chronology */}
          <div className="lg:col-span-5 space-y-6">
            <div className="prose prose-invert max-w-none">
              <h3 className="text-xl font-bold text-zinc-100 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-blue-400" />
                Генезис пограничного кризиса
              </h3>
              
              <div className="text-sm text-zinc-400 space-y-4 leading-relaxed font-sans">
                <p>
                  Обострение отношений между Киевом и Минском в июне 2026 года представляет собой результат долгосрочных структурных изменений в региональной безопасности.
                </p>
                <p>
                  Ультиматум, выдвинутый Зеленским <strong className="text-white">19 июня 2026 года</strong>, требует в течение одной недели отключить и демонтировать четыре ретранслятора, используемых военными РФ для наведения ударных дронов <em className="text-zinc-350">Shahed</em> по мирным объектам Житомирской, Ровенской и Волынской областей.
                </p>
                <p>
                  Первые сообщения об установке оборудования появились ещё в <strong className="text-white">декабре 2025 года</strong> (в частности, на канале <em className="text-zinc-350">«Беларусь головного мозга»</em>). Зеленский заявлял, что антенны ставят буквально на крышах жилых домов, используя мирных граждан как живой щит.
                </p>
                <p>
                  <strong className="text-white">Политический триггер:</strong> Кадровые перестановки в Офисе президента Украины в январе 2026 года привели к пересмотру тактики «не злить деда» (которую продвигал Ермак до конца 2025 года). Теперь Киев говорит с Минском исключительно с позиции силы.
                </p>
              </div>
            </div>

            {/* Interactive controls */}
            <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-400 font-mono">
                Симулятор ответных мер ВСУ
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  id="btn-simulation-normal"
                  onClick={resetSimulation}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                    simulationMode === 'normal'
                      ? 'bg-blue-600 text-white border border-blue-500'
                      : 'bg-zinc-850 text-zinc-300 hover:bg-zinc-800 border border-zinc-750'
                  }`}
                >
                  <RefreshCw className="w-4 h-4" />
                  Нормальный режим
                </button>
                <button
                  id="btn-simulation-ew"
                  onClick={handleEwSimulation}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                    simulationMode === 'ew'
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 border border-blue-500'
                      : 'bg-zinc-850 text-zinc-300 hover:bg-zinc-800 border border-zinc-750'
                  }`}
                >
                  <Radio className="w-4 h-4 animate-pulse" />
                  Применить РЭБ
                </button>
                <button
                  id="btn-simulation-kinetic"
                  onClick={handleKineticSimulation}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                    simulationMode === 'kinetic'
                      ? 'bg-red-600 text-white shadow-lg shadow-red-500/20 border border-red-500'
                      : 'bg-zinc-850 text-zinc-300 hover:bg-zinc-800 border border-zinc-750'
                  }`}
                >
                  <Target className="w-4 h-4" />
                  Точечный удар
                </button>
              </div>

              {/* Dynamic instruction text */}
              <div className="text-xs text-zinc-400 italic bg-[#0a0a0b] p-4 rounded-xl border border-zinc-800">
                {simulationMode === 'normal' && (
                  <span>⚠️ Сигнал активен. Ретрансляторы передают телеметрию и корректируют удары Shahed по Украине. Кликните на вышки на карте для деталей.</span>
                )}
                {simulationMode === 'ew' && (
                  <span className="text-blue-400 font-medium">⚡ Сценарий РЭБ активен: Мощное радиоэлектронное подавление заглушило сигналы корректировки на 100%. Инфраструктура не пострадала.</span>
                )}
                {simulationMode === 'kinetic' && (
                  <span className="text-red-400 font-medium">💥 Кинетический сценарий: Точечные удары дронов-камикадзе физически уничтожили 4 вышки. Сигнал полностью потерян.</span>
                )}
              </div>
            </div>
          </div>

          {/* Right: SVG Interactive map */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-zinc-900 rounded-3xl p-4 sm:p-6 border border-zinc-800 shadow-xl overflow-hidden relative">
              <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0a0a0b] border border-zinc-800 text-[10px] font-mono text-zinc-400">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                Интерактивная карта верификации радиочастот
              </div>

              {/* SVG Map Canvas */}
              <div className="aspect-[16/9] w-full relative bg-[#0a0a0b] rounded-2xl overflow-hidden border border-zinc-800">
                <svg viewBox="0 0 800 450" className="w-full h-full select-none">
                  
                  {/* Grid Lines */}
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />

                  {/* Territory Division: Belarus (Top), Ukraine (Bottom) */}
                  <rect width="800" height="220" fill="rgba(255, 255, 255, 0.01)" />
                  <rect y="220" width="800" height="230" fill="rgba(59, 130, 246, 0.02)" />

                  {/* Border Line */}
                  <line x1="0" y1="220" x2="800" y2="220" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6 4" className="opacity-70" />
                  <text x="740" y="210" fill="#3b82f6" fontSize="10" fontFamily="monospace" className="font-bold opacity-60">ГРАНИЦА</text>

                  {/* Country Labels */}
                  <text x="30" y="50" fill="rgba(255, 255, 255, 0.25)" fontSize="16" fontFamily="sans-serif" className="font-bold tracking-wider font-mono">БЕЛАРУСЬ</text>
                  <text x="30" y="420" fill="rgba(59, 130, 246, 0.25)" fontSize="16" fontFamily="sans-serif" className="font-bold tracking-wider font-mono">УКРАИНА</text>

                  {/* Ukrainian Regions */}
                  <g className="opacity-80">
                    {/* Volyn */}
                    <path d="M 50 250 L 260 250 L 260 410 L 50 410 Z" fill="none" stroke="rgba(59, 130, 246, 0.15)" strokeWidth="1" />
                    <text x="155" y="380" fill="rgba(59, 130, 246, 0.5)" fontSize="12" fontFamily="monospace" textAnchor="middle">ВОЛЫНСКАЯ ОБЛ.</text>
                    
                    {/* Rivne */}
                    <path d="M 260 250 L 500 250 L 500 410 L 260 410 Z" fill="none" stroke="rgba(59, 130, 246, 0.15)" strokeWidth="1" />
                    <text x="380" y="380" fill="rgba(59, 130, 246, 0.5)" fontSize="12" fontFamily="monospace" textAnchor="middle">РОВЕНСКАЯ ОБЛ.</text>

                    {/* Zhytomyr */}
                    <path d="M 500 250 L 750 250 L 750 410 L 500 410 Z" fill="none" stroke="rgba(59, 130, 246, 0.15)" strokeWidth="1" />
                    <text x="625" y="380" fill="rgba(59, 130, 246, 0.5)" fontSize="12" fontFamily="monospace" textAnchor="middle">ЖИТОМИРСКАЯ ОБЛ.</text>
                  </g>

                  {/* Active Jamming Effect */}
                  {simulationMode === 'ew' && (
                    <g>
                      <line x1="0" y1="230" x2="800" y2="230" stroke="#3b82f6" strokeWidth="6" className="opacity-30 animate-pulse" />
                      <line x1="0" y1="235" x2="800" y2="235" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 5" className="opacity-50" />
                    </g>
                  )}

                  {/* Drone Target Lines / Signal propagation */}
                  {towers.map(tower => {
                    const isTargetActive = tower.status === 'active';
                    return (
                      <g key={tower.id}>
                        {isTargetActive && (
                          <>
                            {/* Animated beacon waves */}
                            <circle cx={tower.x} cy={tower.y} r="25" fill="none" stroke="#3b82f6" strokeWidth="1" className="opacity-25 animate-ping" style={{ transformOrigin: `${tower.x}px ${tower.y}px` }} />
                            <circle cx={tower.x} cy={tower.y} r="50" fill="none" stroke="#3b82f6" strokeWidth="0.5" className="opacity-10 animate-ping" style={{ transformOrigin: `${tower.x}px ${tower.y}px`, animationDelay: '0.5s' }} />

                            {/* Dotted Signal Lines to Ukraine */}
                            <line
                              x1={tower.x}
                              y1={tower.y}
                              x2={tower.id === 4 ? 625 : tower.id === 3 ? 625 : tower.id === 2 ? 380 : 155}
                              y2="340"
                              stroke="#3b82f6"
                              strokeWidth="1.5"
                              strokeDasharray="4 4"
                              className="opacity-55 animate-[dash_4s_linear_infinite]"
                            />
                            {/* Drone glyph or indicator sliding */}
                            <circle cx={tower.x + (tower.id === 4 ? 625 - tower.x : tower.id === 3 ? 625 - tower.x : tower.id === 2 ? 380 - tower.x : 155 - tower.x) * 0.4} cy={tower.y + (340 - tower.y) * 0.4} r="4" fill="#3b82f6" className="animate-pulse" />
                          </>
                        )}

                        {tower.status === 'jammed' && (
                          <>
                            {/* Blue EW Jamming waves */}
                            <circle cx={tower.x} cy={tower.y} r="20" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3 3" className="opacity-40 animate-spin" style={{ transformOrigin: `${tower.x}px ${tower.y}px`, animationDuration: '6s' }} />
                          </>
                        )}
                      </g>
                    );
                  })}

                  {/* Draw Towers */}
                  {towers.map(tower => {
                    let color = '#3b82f6'; // active (blue for high-tech)
                    if (tower.status === 'jammed') color = '#1d4ed8';
                    if (tower.status === 'destroyed') color = '#4b5563';

                    const isHovered = activeTower === tower.id;

                    return (
                      <g
                        key={tower.id}
                        className="cursor-pointer"
                        onMouseEnter={() => setActiveTower(tower.id)}
                        onMouseLeave={() => setActiveTower(null)}
                        onClick={() => setActiveTower(tower.id)}
                      >
                        {/* Tower Base structure SVG */}
                        <line x1={tower.x} y1={tower.y} x2={tower.x - 12} y2={tower.y + 40} stroke={color} strokeWidth="2.5" />
                        <line x1={tower.x} y1={tower.y} x2={tower.x + 12} y2={tower.y + 40} stroke={color} strokeWidth="2.5" />
                        <line x1={tower.x - 15} y1={tower.y + 40} x2={tower.x + 15} y2={tower.y + 40} stroke={color} strokeWidth="2" />
                        <line x1={tower.x - 6} y1={tower.y + 20} x2={tower.x + 6} y2={tower.y + 20} stroke={color} strokeWidth="1.5" />
                        
                        {/* Antenna mast top */}
                        <line x1={tower.x} y1={tower.y - 12} x2={tower.x} y2={tower.y} stroke={color} strokeWidth="3" />
                        <circle cx={tower.x} cy={tower.y - 12} r="5" fill={color} className={tower.status === 'active' ? 'animate-pulse' : ''} />

                        {/* Fire/Explosion glyph if destroyed */}
                        {tower.status === 'destroyed' && (
                          <g transform={`translate(${tower.x - 15}, ${tower.y - 25})`}>
                            <path d="M 15 0 L 25 15 L 20 18 L 28 35 L 2 35 L 10 18 L 5 15 Z" fill="#ef4444" className="opacity-80 animate-bounce" />
                            <path d="M 15 10 L 20 20 L 10 20 Z" fill="#ef4444" />
                          </g>
                        )}

                        {/* Interactive Highlight Ring */}
                        {(isHovered || tower.status === 'active') && (
                          <circle cx={tower.x} cy={tower.y} r="16" fill="transparent" stroke={color} strokeWidth="1" className="opacity-40" />
                        )}

                        {/* Label */}
                        <rect x={tower.x - 30} y={tower.y + 48} width="60" height="15" rx="3" fill="rgba(10, 10, 11, 0.9)" stroke={color} strokeWidth="0.5" />
                        <text x={tower.x} y={tower.y + 59} fill="#fff" fontSize="8" fontFamily="monospace" textAnchor="middle" className="font-bold">
                          {tower.id === 1 ? 'Б-1 (Brest)' : tower.id === 2 ? 'Б-2 (Pripyat)' : tower.id === 3 ? 'Г-1 (Rechytsa)' : 'Г-2 (Dobrush)'}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Cyber HUD Overlays */}
                <div className="absolute bottom-3 left-3 bg-[#0a0a0b]/80 border border-zinc-800 px-2 py-1 rounded text-[9px] font-mono text-zinc-400 pointer-events-none">
                  СИГНАЛ: <span className={simulationMode === 'normal' ? 'text-blue-400 font-bold' : simulationMode === 'ew' ? 'text-blue-500' : 'text-zinc-500'}>
                    {simulationMode === 'normal' ? 'ПЕРЕДАЧА' : simulationMode === 'ew' ? 'ЗАГЛУШЕН' : 'ОТКЛЮЧЕН'}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 bg-[#0a0a0b]/80 border border-zinc-800 px-2 py-1 rounded text-[9px] font-mono text-zinc-400 pointer-events-none">
                  ВЕРИФИКАЦИЯ: BELPOL / EW-SCAN
                </div>
              </div>

              {/* Tower Info Box (AnimatePresence) */}
              <div className="mt-4 min-h-[85px] bg-[#0a0a0b] rounded-2xl p-4 border border-zinc-800 flex items-start gap-4">
                <AnimatePresence mode="wait">
                  {activeTower !== null ? (
                    <motion.div
                      key={activeTower}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="w-full grid grid-cols-1 md:grid-cols-4 gap-4"
                    >
                      <div className="md:col-span-1 border-r border-zinc-850 pr-4">
                        <div className="text-xs font-mono text-zinc-500 uppercase">ОБЪЕКТ</div>
                        <div className="text-sm font-bold text-white font-mono mt-1">
                          {towers[activeTower - 1].name.split(' (')[0]}
                        </div>
                      </div>
                      <div className="md:col-span-1 border-r border-zinc-850 pr-4">
                        <div className="text-xs font-mono text-zinc-500 uppercase">ВЫСОТА АНТЕННЫ</div>
                        <div className="text-sm font-bold text-blue-400 font-mono mt-1">
                          {towers[activeTower - 1].height}
                        </div>
                      </div>
                      <div className="md:col-span-2">
                        <div className="text-xs font-mono text-zinc-500 uppercase flex items-center gap-1">
                          <span>ВЕРИФИЦИРОВАННЫЙ СТАТУС & ЦЕЛЬ</span>
                        </div>
                        <p className="text-xs text-zinc-300 mt-1 font-sans">
                          {towers[activeTower - 1].info}{' '}
                          <span className="text-blue-400 font-semibold">
                            Мишень наведения: {towers[activeTower - 1].targetRegion}.
                          </span>
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="w-full flex items-center justify-center text-sm text-zinc-500 italic h-12"
                    >
                      Наведите курсор или кликните на любую вышку (Б-1, Б-2, Г-1, Г-2) на схеме для изучения детальной разведсводки.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
