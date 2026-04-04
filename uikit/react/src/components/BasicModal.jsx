'use client'; // Imprescindible en Next.js App Router

import React, { useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from '@mui/material';
import App_flow from '@/components/App_flow';

export default function BasicModal() {
  const [open, setOpen] = useState(true);

  const handleClickOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <Button variant="contained" onClick={handleClickOpen}>
        Ver Roadmap
      </Button>

      {/* MUI maneja el Portal internamente aquí */}
      <Dialog open={open} onClose={handleClose} aria-labelledby="alert-dialog-title" aria-describedby="alert-dialog-description">
        <DialogTitle id="alert-dialog-title">{'Explora mis experiencias'}</DialogTitle>
        <DialogContent>
            <App_flow />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cerrar</Button>
          <Button onClick={handleClose} autoFocus>
            Aceptar
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
