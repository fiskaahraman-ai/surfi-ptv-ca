'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const DataPlanner = dynamic(() => import('./DataPlanner'), { ssr: false });

// The data-cap planner loads as a client island only when it is about to scroll into view.
// The placeholder has the planner's height, so nothing jumps when it appears.
export default function PlannerLazy() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setOn(true); return; }
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setOn(true); io.disconnect(); } }, { rootMargin: '700px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className="sw-planner-slot">{on ? <DataPlanner /> : <p className="sw-planner-wait">The planner opens as you scroll.</p>}</div>;
}
