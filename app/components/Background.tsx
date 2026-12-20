"use client";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Pure black base */}
      <div className="absolute inset-0 bg-background" />

      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Very subtle phosphor glow top-left */}
      <div
        className="absolute -top-40 -left-40 h-[400px] w-[400px] rounded-full opacity-[0.04]"
        style={{
          background: "#00ff94",
          filter: "blur(120px)",
        }}
      />
    </div>
  );
}
