/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Milestone, Flag, Shield, AlertTriangle } from 'lucide-react';
import { CONCLUSION_TEXT } from '../data';

export default function ConclusionSection() {
  return (
    <section className="py-20 bg-[#0a0a0b] text-white relative overflow-hidden" id="conclusion">
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-radial-[at_50%_120%] from-blue-950/20 via-[#0a0a0b] to-[#0a0a0b] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-3xl mx-auto"
        >
          <Milestone className="w-8 h-8" />
        </motion.div>

        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl font-sans">
          Заключение аналитической группы
        </h2>

        {/* Text paragraph */}
        <div className="text-base sm:text-lg text-zinc-300 leading-relaxed font-sans text-left bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-800 space-y-4">
          <p>
            Геополитический кризис вокруг ультиматума Зеленского от 19 июня 2026 года подвел черту под многолетней стратегией «многовекторного» балансирования Александра Лукашенко. К 26 июня 2026 года Минск подходит в состоянии крайней уязвимости.
          </p>
          <p>
            Физическое бегство белорусского лидера в зарубежную командировку в решающие дни подчеркивает паралич государственной воли перед лицом неизбежного выбора.
          </p>
          <p>
            Наиболее вероятным развитием событий является скрытый технический компромисс при активном противодействии украинских систем РЭБ. Однако, если Москва заставит Минск пойти на конфронтацию, точечный кинетический удар ВСУ по пограничным объектам станет неизбежным шагом.
          </p>
          <p>
            Это зафиксирует переход конфликта на территорию Беларуси, но не приведет к немедленному открытию полноценного сухопутного фронта из-за критической слабости и страха белорусского военно-политического руководства перед лицом прямого столкновения.
          </p>
        </div>

        {/* Action button link to interactive maps or top */}
        <div className="flex justify-center gap-4 pt-4">
          <a
            id="btn-scroll-top"
            href="#interactive-map"
            className="px-6 py-3 rounded-xl bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 hover:scale-[1.02] transition-all font-sans cursor-pointer"
          >
            Вернуться к интерактивной карте
          </a>
          <a
            id="btn-scroll-sources"
            href="#sources"
            className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-800 hover:border-zinc-700 hover:text-white font-bold text-sm transition-all font-sans cursor-pointer"
          >
            Посмотреть все источники
          </a>
        </div>

      </div>
    </section>
  );
}
