import { motion } from 'framer-motion';

/* Dark studio technical SVG illustrations for each project case study */
export default function ProjectArtwork({ type }) {
  if (type === 'valora') {
    return (
      <div className="relative h-full w-full min-h-[280px] overflow-hidden border border-[#292D34] bg-[#12151A] p-6 text-[#F1F0EC] flex flex-col justify-between transition-colors duration-300 group-hover:border-[#E58B55]/60">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#9298A1]">
          <span>SMS PARSER → LEDGER</span>
          <span className="text-[#E58B55]">AI PIPELINE</span>
        </div>

        <svg viewBox="0 0 360 150" className="my-4 w-full">
          <rect x="10" y="54" width="76" height="40" fill="#181C22" stroke="#292D34" />
          <text x="48" y="78" textAnchor="middle" fill="#F1F0EC" fontSize="9" fontFamily="JetBrains Mono">
            SMS INPUT
          </text>

          <rect x="142" y="54" width="76" height="40" fill="#181C22" stroke="#E58B55" strokeWidth="1.4" />
          <text x="180" y="78" textAnchor="middle" fill="#F1F0EC" fontSize="9" fontFamily="JetBrains Mono">
            AI PARSER
          </text>

          <rect x="274" y="54" width="76" height="40" fill="#181C22" stroke="#292D34" />
          <text x="312" y="78" textAnchor="middle" fill="#F1F0EC" fontSize="9" fontFamily="JetBrains Mono">
            ANALYTICS
          </text>

          <motion.line
            x1="86"
            y1="74"
            x2="142"
            y2="74"
            stroke="#E58B55"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            animate={{ strokeDashoffset: [16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />
          <motion.line
            x1="218"
            y1="74"
            x2="274"
            y2="74"
            stroke="#E58B55"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            animate={{ strokeDashoffset: [16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />

          <motion.path
            d="M 10 135 Q 80 128, 130 116 T 240 120 T 350 98"
            fill="none"
            stroke="#F1F0EC"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </svg>

        <div className="flex items-center justify-between border-t border-[#292D34] pt-3 font-mono text-[10px] text-[#9298A1]">
          <span>AUTOMATED EXPENSE EXTRACTION</span>
          <span>FINTECH // 01</span>
        </div>
      </div>
    );
  }

  if (type === 'violet') {
    const heights = [26, 54, 80, 44, 92, 62, 84, 40, 70, 48, 32, 58, 36];
    return (
      <div className="relative h-full w-full min-h-[280px] overflow-hidden border border-[#292D34] bg-[#12151A] p-6 text-[#F1F0EC] flex flex-col justify-between transition-colors duration-300 group-hover:border-[#E58B55]/60">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#9298A1]">
          <span>LOCAL-FIRST DESKTOP CORE</span>
          <span className="text-[#E58B55]">VOICE ENGINE</span>
        </div>

        <div className="my-5 flex h-32 items-center justify-center gap-2 border border-[#292D34] bg-[#0B0D10] px-6">
          {heights.map((h, i) => (
            <motion.div
              key={i}
              className="w-1.5"
              animate={{
                height: [`${h * 0.35}%`, `${h}%`, `${h * 0.4}%`],
                backgroundColor: i === 4 || i === 6 ? '#E58B55' : '#F1F0EC',
                opacity: i === 4 || i === 6 ? 1 : 0.45,
              }}
              transition={{
                duration: 1.3 + (i % 3) * 0.25,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.08,
              }}
            />
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#292D34] pt-3 font-mono text-[10px] text-[#9298A1]">
          <span>AUDIO → INTENT → SYSTEM ACTION</span>
          <span>DESKTOP AI // 02</span>
        </div>
      </div>
    );
  }

  if (type === 'flowcast') {
    return (
      <div className="relative h-full w-full min-h-[280px] overflow-hidden border border-[#292D34] bg-[#12151A] p-6 text-[#F1F0EC] flex flex-col justify-between transition-colors duration-300 group-hover:border-[#E58B55]/60">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#9298A1]">
          <span>CORRIDOR DENSITY MATRIX</span>
          <span className="text-[#E58B55]">FORECASTING</span>
        </div>

        <svg viewBox="0 0 360 150" className="my-4 w-full border border-[#292D34] bg-[#0B0D10]">
          {[30, 60, 90, 120].map((y) => (
            <line key={y} x1="10" y1={y} x2="350" y2={y} stroke="#292D34" strokeOpacity="0.7" />
          ))}
          {[60, 120, 180, 240, 300].map((x) => (
            <line key={x} x1={x} y1="15" x2={x} y2="135" stroke="#292D34" strokeOpacity="0.7" />
          ))}

          <motion.path
            d="M 15 110 C 60 105, 85 45, 135 55 S 210 95, 255 40"
            fill="none"
            stroke="#F1F0EC"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1 }}
          />
          <motion.path
            d="M 255 40 C 285 28, 315 58, 345 32"
            fill="none"
            stroke="#E58B55"
            strokeWidth="2"
            strokeDasharray="5 4"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          />
          <rect x="251" y="36" width="8" height="8" fill="#E58B55" />
          <circle cx="345" cy="32" r="3.5" fill="#E58B55" fillOpacity="0.7" />
        </svg>

        <div className="flex items-center justify-between border-t border-[#292D34] pt-3 font-mono text-[10px] text-[#9298A1]">
          <span>TEMPORAL FLOW &amp; CONGESTION VECTORS</span>
          <span>MOBILITY // 03</span>
        </div>
      </div>
    );
  }

  if (type === 'behavior') {
    const points = [
      { cx: 65, cy: 105, cluster: 'A' },
      { cx: 88, cy: 88, cluster: 'A' },
      { cx: 105, cy: 112, cluster: 'A' },
      { cx: 74, cy: 76, cluster: 'A' },
      { cx: 185, cy: 52, cluster: 'B' },
      { cx: 205, cy: 64, cluster: 'B' },
      { cx: 196, cy: 38, cluster: 'B' },
      { cx: 222, cy: 48, cluster: 'B' },
      { cx: 282, cy: 96, cluster: 'C' },
      { cx: 304, cy: 112, cluster: 'C' },
      { cx: 295, cy: 78, cluster: 'C' },
    ];
    return (
      <div className="relative h-full w-full min-h-[280px] overflow-hidden border border-[#292D34] bg-[#12151A] p-6 text-[#F1F0EC] flex flex-col justify-between transition-colors duration-300 group-hover:border-[#E58B55]/60">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#9298A1]">
          <span>BEHAVIOURAL CLUSTERING</span>
          <span className="text-[#E58B55]">ML MODEL</span>
        </div>

        <svg viewBox="0 0 360 150" className="my-4 w-full border border-[#292D34] bg-[#0B0D10]">
          <line x1="25" y1="130" x2="340" y2="130" stroke="#292D34" />
          <line x1="25" y1="20" x2="25" y2="130" stroke="#292D34" />

          <motion.path
            d="M 140 130 Q 155 75, 250 20"
            fill="none"
            stroke="#E58B55"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />

          {points.map((pt, idx) => (
            <motion.circle
              key={idx}
              cx={pt.cx}
              cy={pt.cy}
              r="4"
              fill={pt.cluster === 'B' ? '#E58B55' : '#F1F0EC'}
              fillOpacity={pt.cluster === 'C' ? 0.35 : 0.85}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.35 }}
            />
          ))}
        </svg>

        <div className="flex items-center justify-between border-t border-[#292D34] pt-3 font-mono text-[10px] text-[#9298A1]">
          <span>FEATURE EXTRACTION &amp; SEGMENTATION</span>
          <span>ML // 04</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full min-h-[280px] overflow-hidden border border-[#292D34] bg-[#12151A] p-6 text-[#F1F0EC] flex flex-col justify-between transition-colors duration-300 group-hover:border-[#E58B55]/60">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#9298A1]">
        <span>STATE &amp; PRIORITY MATRIX</span>
        <span className="text-[#E58B55]">REACT UI</span>
      </div>

      <div className="my-4 space-y-2.5 font-mono text-xs">
        {[
          { tag: 'P1', title: 'Component State Architecture', status: 'DONE' },
          { tag: 'P1', title: 'Priority Filtering & Sorting', status: 'DONE' },
          { tag: 'P2', title: 'Completion Progress Tracker', status: 'ACTIVE' },
        ].map((row, idx) => (
          <motion.div
            key={row.title}
            initial={{ x: -16, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.14, duration: 0.45 }}
            className="flex items-center justify-between border border-[#292D34] bg-[#181C22] px-3.5 py-2.5"
          >
            <div className="flex items-center gap-3">
              <span className="bg-[#E58B55] px-1.5 py-0.5 text-[10px] font-semibold text-[#0B0D10]">
                {row.tag}
              </span>
              <span className="text-[11px] text-[#F1F0EC]">{row.title}</span>
            </div>
            <span
              className={`text-[10px] ${
                row.status === 'DONE' ? 'text-[#9298A1]' : 'text-[#E58B55] font-semibold'
              }`}
            >
              {row.status}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-[#292D34] pt-3 font-mono text-[10px] text-[#9298A1]">
        <span>TASK ORGANISATION &amp; TRACKING</span>
        <span>WEB APP // 05</span>
      </div>
    </div>
  );
}
