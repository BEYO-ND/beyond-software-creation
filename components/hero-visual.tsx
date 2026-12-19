export function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto hidden aspect-square w-full max-w-[540px] items-center justify-center lg:flex"
    >
      <div className="absolute inset-[34%] rounded-full bg-accent/10 blur-3xl" />
      <svg
        viewBox="0 0 540 540"
        fill="none"
        className="relative h-full w-full text-white/10"
        role="presentation"
        focusable="false"
      >
        <g stroke="currentColor" strokeWidth="1">
          <circle cx="270" cy="270" r="250" />
          <circle cx="270" cy="270" r="130" />
          <circle cx="270" cy="270" r="70" />
          <path d="M270 20v42M270 478v42M20 270h42M478 270h42" />
        </g>
        <g
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 9"
          className="orbit orbit-slower"
        >
          <circle cx="270" cy="270" r="190" />
        </g>
        <g
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="1 14"
          className="orbit orbit-slow"
        >
          <circle cx="270" cy="270" r="220" />
        </g>
        <g className="text-accent">
          <circle cx="270" cy="270" r="28" fill="currentColor" opacity="0.08" />
          <circle cx="270" cy="270" r="5" fill="currentColor" />
          <circle cx="270" cy="80" r="3" fill="currentColor" opacity="0.8" />
          <circle cx="440" cy="330" r="2.5" fill="currentColor" opacity="0.6" />
          <circle cx="130" cy="360" r="2" fill="currentColor" opacity="0.7" />
        </g>
        <g className="text-orbit-400">
          <circle cx="140" cy="170" r="3" fill="currentColor" opacity="0.8" />
          <circle cx="380" cy="150" r="2" fill="currentColor" opacity="0.6" />
        </g>
        <g stroke="currentColor" strokeWidth="1" className="text-white/25">
          <path d="M270 212v-32M270 360v-32M212 270h-32M360 270h-32" />
        </g>
      </svg>
    </div>
  );
}
