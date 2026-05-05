'use client';

import { useEffect } from 'react';

export default function AOSInit() {
  useEffect(() => {
    const initAOS = async () => {
      const AOS = (await import('aos'))?.default;
      await import('aos/dist/aos.css');
      AOS?.init({
        duration: 900,
        easing: 'ease-out-cubic',
        once: false,
        mirror: true,
        offset: 60,
        delay: 0,
      });
    };
    initAOS();
  }, []);

  return null;
}