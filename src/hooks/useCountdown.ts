'use client';
import { useEffect, useState } from 'react';

function pad(n: number) {
  return String(n).padStart(2, '0');
}

export function useCountdown(endTime: string) {
  const [display, setDisplay] = useState('');
  const [urgent, setUrgent] = useState(false);

  useEffect(() => {
    const end = new Date(endTime).getTime();

    function tick() {
      const diff = end - Date.now();
      if (diff <= 0) {
        setDisplay('Ended');
        setUrgent(true);
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);

      if (d > 0) {
        setDisplay(`${d}d ${pad(h)}h ${pad(m)}m`);
      } else {
        setDisplay(`${pad(h)}:${pad(m)}:${pad(s)}`);
      }
      setUrgent(d === 0 && h === 0);
    }

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endTime]);

  return { display, urgent };
}
