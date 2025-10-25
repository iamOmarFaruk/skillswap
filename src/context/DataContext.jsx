import { createContext, useContext, useMemo } from 'react';

// Simple resource wrapper for Suspense
function createResource(promise) {
  let status = 'pending';
  let result;
  const suspender = promise
    .then((r) => {
      status = 'success';
      result = r;
    })
    .catch((e) => {
      status = 'error';
      result = e;
    });
  return {
    read() {
      if (status === 'pending') throw suspender;
      if (status === 'error') throw result;
      return result;
    }
  };
}

async function fetchJson(path) {
  const res = await fetch(path, { headers: { 'Content-Type': 'application/json' } });
  if (!res.ok) throw new Error(`Failed to load ${path}`);
  return await res.json();
}

export const DataContext = createContext(null);

export function DataProvider({ children }) {
  const value = useMemo(() => {
    return {
      hero: createResource(fetchJson('/data/hero.json')),
      skills: createResource(fetchJson('/data/skills.json')),
      providers: createResource(fetchJson('/data/providers.json')),
      howItWorks: createResource(fetchJson('/data/how-it-works.json')),
      successStories: createResource(fetchJson('/data/success-stories.json')),
      cta: createResource(fetchJson('/data/cta.json')),
    };
  }, []);

  return (
    <DataContext.Provider value={value}>{children}</DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
