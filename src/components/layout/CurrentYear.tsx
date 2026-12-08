"use client";

import { useSyncExternalStore } from "react";

function subscribe(onYearChange: () => void) {
  const timer = window.setInterval(onYearChange, 60 * 60 * 1000);
  return () => window.clearInterval(timer);
}

function getBrowserYear() {
  return new Date().getFullYear();
}

function getServerYear() {
  return null;
}

export default function CurrentYear() {
  const year = useSyncExternalStore(subscribe, getBrowserYear, getServerYear);
  return year;
}
