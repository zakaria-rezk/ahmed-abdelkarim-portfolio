'use client';

import { useEffect, useState } from 'react';

/** Local time in Cairo, the way a status bar would show it. */
export default function Clock() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const t = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Cairo',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(d);
      setNow(t);
    };
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="clock" aria-label="Local time in Egypt">
      <b>CAIRO</b> {now ? now : '--:--'}
    </span>
  );
}
