/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShieldAlert, Clock, Calendar, Users, AlertTriangle } from 'lucide-react';

const towerImg = '/src/assets/images/border_tower_twilight_1782255427164.jpg';

export default function BriefingHeader() {
  return (
    <header className="relative bg-[#0a0a0b] text-white overflow-hidden border-b border-zinc-900">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-radial-[at_50%_-20%] from-blue-950/10 via-[#0a0a0b] to-[#0a0a0b] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main heading and meta info */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider"
            >
              <ShieldAlert className="w-4 h-4 animate-pulse text-blue-500" />
              Горячая точка • Геополитический кризис 2026
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none font-sans"
            >
              Кризис на Границе:<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-300">
                Ультиматум Зеленского
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-zinc-400 leading-relaxed max-w-2xl font-sans"
            >
              Аналитический разбор обострения отношений между Киевом и Минском к концу июня 2026 года. Позиции сторон, скрытая мобилизация, роль Кремля и сценарии развития событий вокруг ретрансляторов БпЛА Shahed.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 text-sm font-mono text-zinc-400 pt-4"
            >
              <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-4 py-1.5 rounded-full">
                <Calendar className="w-4 h-4 text-blue-400" />
                <span>Июнь 2026</span>
              </div>
              <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-4 py-1.5 rounded-full">
                <Clock className="w-4 h-4 text-blue-400" />
                <span>Обновлено: 24 июня 2026</span>
              </div>
              <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-4 py-1.5 rounded-full">
                <Users className="w-4 h-4 text-blue-400" />
                <span>25 Верифицированных Источников</span>
              </div>
            </motion.div>
          </div>

          {/* Hero image card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative group rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl shadow-blue-950/10">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-transparent opacity-80 z-10 pointer-events-none" />
              <img
                src={towerImg}
                alt="Ретрансляторы на вышках сотовой связи на границе"
                className="w-full h-[300px] sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-1">
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-mono uppercase font-bold border border-blue-500/20">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Пограничный передатчик
                </div>
                <p className="text-sm text-zinc-200 font-medium font-sans">
                  Вышка сотовой связи с российским корректирующим оборудованием в Брестской области (3D-визуализация)
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </header>
  );
}
