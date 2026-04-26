'use client';

import { useColorScheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import SvgIcon from '@/components/SvgIcon';
import { useEffect, useState } from 'react';

export default function DarkModeToggle() {
  const { mode, setMode } = useColorScheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; // prevent hydration mismatch
  }

  const toggleMode = () => {
    setMode(mode === 'light' ? 'dark' : 'light');
  };

  return (
    <IconButton onClick={toggleMode} color="inherit" aria-label="Toggle Dark Mode" sx={{ mx: 1 }}>
      {mode === 'dark' ? <SvgIcon name="tabler-sun" size={20} /> : <SvgIcon name="tabler-moon" size={20} />}
    </IconButton>
  );
}
