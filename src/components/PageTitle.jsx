import { useEffect } from 'react';

const BRAND = 'SkillSwap';

function PageTitle({ title, suffix }) {
  useEffect(() => {
    const parts = [title, BRAND, suffix].filter(Boolean);
    document.title = parts.join(' | ');
    return () => {
      // Optionally reset to brand on unmount to avoid stale titles during fast nav
      document.title = BRAND;
    };
  }, [title, suffix]);

  return null;
}

export default PageTitle;


