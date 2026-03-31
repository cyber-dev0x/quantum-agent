export const formatTime = (timestamp: number) =>
  new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(timestamp);

export const formatRelative = (timestamp: number) => {
  const deltaSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));

  if (deltaSec < 60) {
    return `${deltaSec}s ago`;
  }

  if (deltaSec < 3600) {
    return `${Math.floor(deltaSec / 60)}m ago`;
  }

  return `${Math.floor(deltaSec / 3600)}h ago`;
};

export const trendTone = (value: number) => {
  if (value >= 1.2) return "text-emerald-300";
  if (value >= 0) return "text-cyan-300";
  return "text-rose-300";
};
