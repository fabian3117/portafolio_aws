'use client'; // Imprescindible en Next.js App Router

import React, { useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from '@mui/material';
import App_flow from '@/components/App_flow';
export default function BasicModal() {
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <Button variant="contained" onClick={handleClickOpen}>
        Ver Roadmap
      </Button>

      {/* Pasamos 'open' y 'handleClose' correctamente */}
      <App_flow is_open={open} handle_close={handleClose} />
    </div>
  );
}