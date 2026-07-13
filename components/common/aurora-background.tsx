export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute left-1/2 top-[-10%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-blue-600/30 blur-[120px] animate-aurora" />
      <div className="absolute right-[-10%] top-[10%] h-[28rem] w-[28rem] rounded-full bg-purple-600/25 blur-[110px] animate-blob" />
      <div
        className="absolute left-[-10%] bottom-[-5%] h-[30rem] w-[30rem] rounded-full bg-cyan-500/20 blur-[110px] animate-blob"
        style={{ animationDelay: "-8s" }}
      />
      <div
        className="absolute right-[15%] bottom-[-15%] h-[24rem] w-[24rem] rounded-full bg-pink-500/15 blur-[100px] animate-float-slow"
        style={{ animationDelay: "-4s" }}
      />
    </div>
  );
}
