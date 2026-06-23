/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { HelpCircle, Milestone, EyeOff, Radio, AlertTriangle, ShieldAlert, Sparkles, LogOut, ChevronRight } from 'lucide-react';
import { KREMLIN_TEXT } from '../data';

const chessImg = '/src/assets/images/chess_zugzwang_1782255451232.jpg';

export default function KremlinZugzwang() {
  return (
    <section className="py-16 bg-[#0a0a0b] text-white border-b border-zinc-900 overflow-hidden" id="kremlin-zugzwang">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Background ambient color */}
        <div className="absolute -left-32 top-1/4 w-96 h-96 rounded-full bg-blue-950/10 blur-3xl pointer-events-none" />
        <div className="absolute -right-32 bottom-1/4 w-96 h-96 rounded-full bg-indigo-950/10 blur-3xl pointer-events-none" />

        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-mono uppercase"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Кремлёвский прессинг & Ловушка
          </motion.div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-3 font-sans">
            Роль Кремля и Тактический Цугцванг Лукашенко
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Каждое решение ведёт к ухудшению позиции: между неотвратимым ударом ВСУ и силовым отстранением со стороны Москвы.
          </p>
        </div>

        {/* Bento Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Image and Zugzwang Concept (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="relative rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900 flex-1">
              <img
                src={chessImg}
                alt="Цугцванг: Тупиковая ситуация для Лукашенко"
                className="w-full h-full object-cover min-h-[300px]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-mono uppercase font-bold border border-blue-500/20">
                  Политология кризиса
                </div>
                <h3 className="text-xl font-bold text-white font-sans">Положение Цугцванга</h3>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  Отключить ретрансляторы &mdash; спровоцировать Кремль на переворот в Минске. Оставить ретрансляторы &mdash; получить высокоточные ракетные удары ВСУ.
                </p>
              </div>
            </div>

            {/* Escape details block */}
            <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
                  <LogOut className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-200 font-sans">«Длительная заграничная командировка»</h4>
                  <p className="text-xs text-zinc-500 font-mono">Объявлена 23 июня 2026 г.</p>
                </div>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Физическое самоустранение из эпицентра кризиса за три дня до истечения срока ультиматума Зеленского. Формальный предлог &mdash; встреча с Путиным для решения экономических споров. Фактический &mdash; попытка уйти с линии удара.
              </p>
            </div>
          </div>

          {/* Right Block: Content Details (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Split Opinion from Moscow */}
            <div className="bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-800 space-y-6">
              <h3 className="text-lg font-bold text-zinc-200 border-b border-zinc-800 pb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-400" />
                Двоякие сигналы Кремля: Разделяй и эскалируй
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Opinion 1: Dmitry Peskov */}
                <div className="space-y-3 bg-[#0a0a0b] p-4 rounded-2xl border border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-xs font-mono text-zinc-500 uppercase">Дмитрий Песков</span>
                  </div>
                  <h4 className="text-xs font-bold text-blue-400 uppercase font-sans">«Сами защищайте суверенитет»</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    Назвал требования Украины «абсолютно агрессивным вмешательством», однако цинично добавил, что Минск должен решать проблемы защиты своего суверенитета самостоятельно.
                  </p>
                </div>

                {/* Opinion 2: Sergey Lavrov */}
                <div className="space-y-3 bg-[#0a0a0b] p-4 rounded-2xl border border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    <span className="text-xs font-mono text-zinc-500 uppercase">Сергей Лавров</span>
                  </div>
                  <h4 className="text-xs font-bold text-blue-400 uppercase font-sans">«Задействуем весь комплекс мер»</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    Занял жесткую позицию, апеллируя к Договору о союзных гарантиях безопасности (март 2025). Готовность Москвы применить любые силы, включая тактическое ядерное оружие.
                  </p>
                </div>
              </div>

              {/* Usov Insight */}
              <div className="bg-red-500/5 border border-red-500/10 rounded-2xl p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-red-400 font-sans">Идеальный сценарий Кремля: Сакральная Жертва</h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed font-sans">
                    Политолог Павел Усов отмечает: для Москвы идеальным сценарием является превращение Беларуси в сакральную жертву украинского удара. Это полностью уничтожит остатки суверенитета РБ, легитимизирует ввод полноценного контингента РФ и позволит нанести массированные ответные удары непосредственно с белорусских военных баз.
                  </p>
                </div>
              </div>
            </div>

            {/* General Text summary from OCR */}
            <div className="bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-800 text-sm text-zinc-400 leading-relaxed space-y-4 font-sans">
              <p>
                В интервью телеканалу <span className="text-blue-400 font-medium font-mono">Al Arabiya 15 июня 2026 года</span> Александр Лукашенко принёс извинения перед Владимиром Зеленским и попытался организовать двустороннюю встречу на нейтральной территории, чтобы найти компромисс.
              </p>
              <p>
                Но под жестким давлением со стороны Москвы, требующей тотальной интеграции, манёвр не удался. Все решения Минска теперь координируются с кабинетом Путина во время экстренных встреч за закрытыми дверями.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
