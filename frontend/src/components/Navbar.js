import React from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import GavelIcon from '@mui/icons-material/Gavel';

const Navbar = () => {
  return (
    <AppBar position="static" color="primary" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <Toolbar>
        <Box sx={{ bgcolor: 'secondary.main', borderRadius: '8px', p: 0.5, display: 'flex', mr: 1.5 }}>
          <GavelIcon sx={{ color: 'primary.main' }} />
        </Box>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          Legalens AI
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;