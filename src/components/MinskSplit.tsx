/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, FileText, Target, AlertTriangle, ShieldCheck, HeartCrack, ChevronRight, BookOpen } from 'lucide-react';
import { mobilizationMeasures, MINSK_TEXT, MOBILIZATION_TEXT } from '../data';

export default function MinskSplit() {
  const [selectedMeasure, setSelectedMeasure] = useState<number | null>(null);

  return (
    <section className="py-16 bg-[#0a0a0b] text-white border-b border-zinc-900" id="minsk-split">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-mono uppercase mb-4">
            <Users className="w-3.5 h-3.5 text-blue-500" />
            ВНУТРЕННЯЯ ПОЛИТИКА
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Внутренний Раскол в Минске & Тайная Милитаризация
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Двуличная стратегия режима: примирительная риторика генералов против агрессивной пропаганды и скрытого перевода экономики на военные рельсы.
          </p>
        </div>

        {/* Dual Split visual */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Side 1: Military Pacifists */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-emerald-950/50 relative group"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-sans">«Голуби мира» в погонах</h3>
                <p className="text-xs text-emerald-400 font-mono">Минобороны и Совет Безопасности РБ</p>
              </div>
            </div>
            
            <p className="text-sm text-zinc-400 leading-relaxed font-sans mb-6">
              Военное руководство демонстрирует подчёркнутое миролюбие, стремясь дистанцироваться от прямого военного участия в агрессии РФ:
            </p>

            <div className="space-y-4">
              <div className="bg-[#0a0a0b] p-4 rounded-2xl border border-zinc-800 shadow-xs">
                <p className="text-xs font-mono text-emerald-400 font-bold">Виктор Хренин • Министр обороны РБ</p>
                <p className="text-sm italic text-zinc-300 mt-1.5 font-sans">
                  «Полное отсутствие военного смысла для Беларуси вступать в конфликт &mdash; от слова совсем. Наша группировка на южном направлении удерживается исключительно в минимальном оборонительном составе.»
                </p>
              </div>

              <div className="bg-[#0a0a0b] p-4 rounded-2xl border border-zinc-800 shadow-xs">
                <p className="text-xs font-mono text-emerald-400 font-bold">Александр Вольфович • Госсекретарь СБ РБ</p>
                <p className="text-sm italic text-zinc-300 mt-1.5 font-sans">
                  Призывает к скорейшей остановке боевых действий и началу дипломатических переговоров, упрекая европейские государства в искусственном раздувании очага войны на границе.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Side 2: Propaganda & "Anesthesia" */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-red-950/50 relative group"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20">
                <HeartCrack className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-sans">«Дешёвый лидокаин»</h3>
                <p className="text-xs text-red-400 font-mono">Государственная пропаганда и медиа</p>
              </div>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed font-sans mb-6">
              Госпропаганда удерживает высокий уровень агрессии в эфирах. Аналитик Артем Шрайбман объясняет это необходимостью обезболивания электората:
            </p>

            <div className="space-y-4">
              <div className="bg-[#0a0a0b] p-4 rounded-2xl border border-zinc-800 shadow-xs">
                <p className="text-xs font-mono text-red-400 font-bold">Анализ Артема Шрайбмана</p>
                <p className="text-sm text-zinc-300 mt-1.5 font-sans">
                  Эмоциональные выпады и бравада пропагандистов выполняют роль психологического обезболивающего. Если бы лоялисты слышали только реальные признания о слабости и уязвимости Беларуси перед ВСУ, это вызвало бы повальную панику в рядах номенклатуры.
                </p>
              </div>

              <div className="bg-[#0a0a0b] p-4 rounded-2xl border border-zinc-800 shadow-xs">
                <p className="text-xs font-mono text-red-400 font-bold">Скрытые страхи элиты</p>
                <p className="text-sm text-zinc-300 mt-1.5 font-sans">
                  Искусственная симуляция силы призвана скрыть тотальное отставание в сфере военных БпЛА, защитных систем РЭБ и технологического паритета на границе.
                </p>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Detailed text of mobilization */}
        <div className="prose prose-invert max-w-4xl mx-auto mb-12">
          <p className="text-zinc-400 leading-relaxed font-sans text-center">
            {MINSK_TEXT.trim().split('\n\n')[0]}
          </p>
          <p className="text-zinc-400 leading-relaxed font-sans mt-4 text-center">
            {MOBILIZATION_TEXT}
          </p>
        </div>

        {/* 30-page Latushko Report Table */}
        <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-[0.02] select-none pointer-events-none">
            <BookOpen className="w-64 h-64 text-blue-500" />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-800 pb-6 mb-6 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-xl">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-sans text-white">30-страничный доклад Павла Латушко</h3>
                <p className="text-xs text-zinc-500 font-mono">Передано главе МИД Украины Андрею Сибиге • Лето 2026</p>
              </div>
            </div>
            <span className="text-xs font-mono px-3.5 py-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full">
              Милитаризация: СЕКРЕТНО
            </span>
          </div>

          {/* Table representation with interactive rows */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-850 text-xs font-mono text-zinc-500 uppercase tracking-wider">
                  <th className="py-3 px-4">Сектор подготовки</th>
                  <th className="py-3 px-4">Конкретные меры и индикаторы</th>
                  <th className="py-3 px-4 hidden md:table-cell">Стратегическое значение</th>
                </tr>
              </thead>
              <tbody>
                {mobilizationMeasures.map((measure, idx) => {
                  const isSelected = selectedMeasure === idx;
                  return (
                    <tr
                      key={measure.direction}
                      onClick={() => setSelectedMeasure(isSelected ? null : idx)}
                      className={`border-b border-zinc-850/50 hover:bg-zinc-850/30 transition-colors cursor-pointer ${
                        isSelected ? 'bg-zinc-850/50' : ''
                      }`}
                    >
                      <td className="py-4 px-4 font-bold text-zinc-200 text-sm font-sans flex items-center gap-2">
                        <ChevronRight className={`w-4 h-4 text-blue-400 transition-transform ${
                          isSelected ? 'rotate-90' : ''
                        }`} />
                        {measure.direction}
                      </td>
                      <td className="py-4 px-4 text-sm text-zinc-300 font-sans">
                        {measure.measures}
                        {/* Mobile collapsed strategic value */}
                        {isSelected && (
                          <div className="mt-2 text-xs text-blue-400 md:hidden bg-[#0a0a0b] p-3 rounded-lg border border-zinc-800 font-mono">
                            <strong>Стратегическое значение:</strong> {measure.strategicValue}
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-4 text-xs font-mono text-zinc-400 hidden md:table-cell">
                        {measure.strategicValue}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Notice on active exercises */}
          <div className="mt-8 flex items-start gap-3 bg-red-500/5 border border-red-500/10 rounded-2xl p-4">
            <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5 animate-pulse" />
            <div className="text-xs text-zinc-400 leading-relaxed font-sans">
              <strong>Внимание! Срочная сводка из приграничной зоны (Гомельщина, Речица):</strong> На утро 24 июня 2026 года назначены экстренные плановые тактико-специальные учения ОМОН и Внутренних Войск. Жители предупреждены о звуках выстрелов, взрывов в черте города с 6:00 до 8:00 утра. Наблюдается скрытая переброска автоколонн изъятой гражданской техники.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
