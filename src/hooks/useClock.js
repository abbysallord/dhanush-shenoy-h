import { useEffect, useState } from 'react';

const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });

function now() {
  const time = fmt.format(new Date());
  const hour = Number(time.slice(0, 2));
  return { time, awake: hour >= 7 || hour < 1 };
}

export function useClock() {
  const [state, setState] = useState(now);
  useEffect(() => {
    const id = setInterval(() => setState(now()), 15000);
    return () => clearInterval(id);
  }, []);
  return state;
}
