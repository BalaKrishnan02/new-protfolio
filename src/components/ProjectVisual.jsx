import { useState } from 'react';
import {
  GraduationCap,
  Search,
  ReceiptText,
  Activity,
  Recycle,
  CalendarClock,
} from 'lucide-react';

function DomainPreview({ theme, accent }) {
  const isCyan = accent === 'cyan';
  const strokeHex = isCyan ? '#00F0FF' : '#C8FF00';
  const accentBg = isCyan ? 'bg-cyan-neon' : 'bg-lime-neon';
  const accentText = isCyan ? 'text-cyan-neon' : 'text-lime-neon';
  const accentBorder = isCyan ? 'border-cyan-neon/35' : 'border-lime-neon/35';

  switch (theme) {
    case 'acadex':
      return (
        <div className="h-full w-full p-4 flex flex-col justify-between bg-gradient-to-br from-[#192033] via-[#131826] to-[#0D101B]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-lime-neon/15 border border-lime-neon/35 text-lime-neon">
                <GraduationCap className="w-4 h-4" />
              </span>
              <span className="font-mono text-[11px] text-zinc-300 tracking-wider">
                ACADEX // SIS PORTAL
              </span>
            </div>
            <span className="h-2 w-2 rounded-full bg-lime-neon" />
          </div>

          <div className="grid grid-cols-3 gap-2 my-2">
            {['ROSTER', 'COURSES', 'ATTENDANCE'].map((tab, i) => (
              <div
                key={tab}
                className={`rounded-lg border px-2 py-1.5 font-mono text-[10px] ${
                  i === 0
                    ? 'border-lime-neon/50 bg-lime-neon/10 text-lime-neon'
                    : 'border-white/10 bg-white/[0.03] text-muted-400'
                }`}
              >
                {tab}
              </div>
            ))}
          </div>

          <div className="space-y-1.5">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-charcoal-900/90 px-3 py-2"
              >
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-cyan-neon/70" />
                  <div className="h-2 w-24 sm:w-32 rounded bg-white/15" />
                </div>
                <div className="h-2 w-12 rounded bg-lime-neon/40" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'tracknet':
      return (
        <div className="h-full w-full p-4 flex flex-col justify-between bg-gradient-to-br from-[#192033] via-[#131826] to-[#0D101B]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-cyan-neon/15 border border-cyan-neon/35 text-cyan-neon">
                <Search className="w-4 h-4" />
              </span>
              <span className="font-mono text-[11px] text-zinc-300 tracking-wider">
                TRACKNET // PLATE QUERY
              </span>
            </div>
            <span className="font-mono text-[10px] text-cyan-neon">SCANNER UI</span>
          </div>

          <div className="my-2 rounded-xl border border-cyan-neon/40 bg-charcoal-950 p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-cyan-neon/15 font-mono text-[10px] text-cyan-neon">
                ID
              </span>
              <span className="font-mono text-sm tracking-[0.22em] text-white font-bold">
                REG-PLATE-QUERY
              </span>
            </div>
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-neon animate-pulse" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
              <p className="font-mono text-[9px] text-muted-500">REGISTRY</p>
              <div className="mt-1.5 h-2 w-20 rounded bg-white/20" />
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
              <p className="font-mono text-[9px] text-muted-500">STATUS</p>
              <div className="mt-1.5 h-2 w-16 rounded bg-lime-neon/50" />
            </div>
          </div>
        </div>
      );

    case 'rcm':
      return (
        <div className="h-full w-full p-4 flex flex-col justify-between bg-gradient-to-br from-[#192033] via-[#131826] to-[#0D101B]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`p-1.5 rounded-lg border ${accentBorder} bg-lime-neon/10 ${accentText}`}>
                <ReceiptText className="w-4 h-4" />
              </span>
              <span className="font-mono text-[11px] text-zinc-300 tracking-wider">
                RCM // BILLING PIPELINE
              </span>
            </div>
            <span className="font-mono text-[10px] text-lime-neon">CYCLE FLOW</span>
          </div>

          <div className="grid grid-cols-4 gap-1.5 my-2">
            {['INTAKE', 'CODE', 'CLAIM', 'SETTLE'].map((stage, idx) => (
              <div
                key={stage}
                className="rounded-lg border border-white/10 bg-charcoal-900/90 p-2 text-center"
              >
                <span className="block font-mono text-[9px] text-muted-400">{stage}</span>
                <span
                  className={`mt-1.5 block h-1.5 rounded-full ${
                    idx < 3 ? accentBg : 'bg-cyan-neon/70'
                  }`}
                />
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 flex items-center justify-between">
            <div className="space-y-1.5">
              <div className="h-2 w-28 rounded bg-white/20" />
              <div className="h-1.5 w-20 rounded bg-white/10" />
            </div>
            <span className="px-2 py-0.5 rounded bg-lime-neon/15 border border-lime-neon/35 font-mono text-[10px] text-lime-neon">
              RECONCILED
            </span>
          </div>
        </div>
      );

    case 'queue':
      return (
        <div className="h-full w-full p-4 flex flex-col justify-between bg-gradient-to-br from-[#192033] via-[#131826] to-[#0D101B]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-cyan-neon/15 border border-cyan-neon/35 text-cyan-neon">
                <Activity className="w-4 h-4" />
              </span>
              <span className="font-mono text-[11px] text-zinc-300 tracking-wider">
                OPD // QUEUE ENGINE
              </span>
            </div>
            <span className="font-mono text-[10px] text-cyan-neon">LIVE BOARD</span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-2">
            {[
              { code: 'OPD-01', state: 'NOW' },
              { code: 'OPD-02', state: 'NEXT' },
              { code: 'TRIAGE', state: 'WAIT' },
            ].map((slot, idx) => (
              <div
                key={slot.code}
                className={`rounded-xl border p-2.5 ${
                  idx === 0
                    ? 'border-cyan-neon/60 bg-cyan-neon/10'
                    : 'border-white/10 bg-charcoal-900/90'
                }`}
              >
                <p className="font-mono text-[10px] text-muted-400">{slot.state}</p>
                <p className="mt-1 font-display text-xs font-bold text-white">{slot.code}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
            <span className="font-mono text-[10px] text-muted-400">TOKEN PROGRESSION</span>
            <div className="flex gap-1">
              <span className="h-2 w-6 rounded-full bg-cyan-neon" />
              <span className="h-2 w-4 rounded-full bg-lime-neon/60" />
              <span className="h-2 w-3 rounded-full bg-white/15" />
            </div>
          </div>
        </div>
      );

    case 'waste':
      return (
        <div className="h-full w-full p-4 flex flex-col justify-between bg-gradient-to-br from-[#192033] via-[#131826] to-[#0D101B]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-lime-neon/15 border border-lime-neon/35 text-lime-neon">
                <Recycle className="w-4 h-4" />
              </span>
              <span className="font-mono text-[11px] text-zinc-300 tracking-wider">
                CIVIC // BIN TELEMETRY
              </span>
            </div>
            <span className="font-mono text-[10px] text-lime-neon">ZONE MAP</span>
          </div>

          <div className="space-y-2 my-2">
            {[
              { zone: 'ZONE NORTH', fill: 'w-4/5', color: 'bg-lime-neon' },
              { zone: 'ZONE CENTRAL', fill: 'w-1/2', color: 'bg-cyan-neon' },
              { zone: 'ZONE EAST', fill: 'w-1/3', color: 'bg-white/40' },
            ].map((item) => (
              <div key={item.zone} className="space-y-1">
                <div className="flex justify-between font-mono text-[9px] text-muted-400">
                  <span>{item.zone}</span>
                  <span>SENSOR TRACK</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className={`h-full rounded-full ${item.fill} ${item.color}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return (
        <div className="h-full w-full p-4 flex flex-col justify-between bg-gradient-to-br from-[#192033] via-[#131826] to-[#0D101B]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-cyan-neon/15 border border-cyan-neon/35 text-cyan-neon">
                <CalendarClock className="w-4 h-4" />
              </span>
              <span className="font-mono text-[11px] text-zinc-300 tracking-wider">
                MEDBOOK // SCHEDULER
              </span>
            </div>
            <span className="font-mono text-[10px] text-cyan-neon">SLOTS</span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-2">
            {['09:30 AM', '11:00 AM', '02:15 PM', '04:00 PM', '05:30 PM', '06:45 PM'].map(
              (slot, idx) => (
                <div
                  key={slot}
                  className={`rounded-lg border px-2 py-1.5 text-center font-mono text-[10px] ${
                    idx === 1
                      ? 'border-cyan-neon bg-cyan-neon/15 text-cyan-neon font-bold'
                      : 'border-white/10 bg-white/[0.03] text-zinc-300'
                  }`}
                >
                  {slot}
                </div>
              )
            )}
          </div>

          <svg viewBox="0 0 200 12" className="w-full h-3 opacity-60">
            <line x1="0" y1="6" x2="200" y2="6" stroke={strokeHex} strokeWidth="1" strokeDasharray="4 4" />
          </svg>
        </div>
      );
  }
}

export function ProjectVisual({ project, className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/20 bg-charcoal-900 ${className}`}
    >
      {project.screenshot && !imgFailed ? (
        <img
          src={project.screenshot}
          alt={`${project.name} interface preview`}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <DomainPreview theme={project.visualTheme} accent={project.accent} />
      )}
    </div>
  );
}
