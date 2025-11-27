'use client';

import { useRef, useEffect } from 'react';

export function useWorker(workerFactory: () => Worker) {
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    workerRef.current = workerFactory();
    return () => {
      workerRef.current?.terminate();
    };
  }, [workerFactory]);

  return workerRef;
}