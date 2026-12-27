"use client";

import { useEffect, useState } from "react";
import { hours } from "../lib/site";

/**
 * Today's hours. Rendered on the server with the common weekday hours, then
 * corrected on the client once we know the visitor's day.
 */
export default function OpenToday() {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    setToday(hours[new Date().getDay()].open);
  }, []);

  return <b>{today ?? hours[1].open}</b>;
}
