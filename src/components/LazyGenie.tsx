"use client";

import dynamic from "next/dynamic";

// The Genie chat drawer is heavy and not needed for first paint: load it after the page is interactive.
const GenieAssistant = dynamic(() => import("./GenieAssistant").then((m) => m.GenieAssistant), { ssr: false });

export function LazyGenie() {
  return <GenieAssistant />;
}
