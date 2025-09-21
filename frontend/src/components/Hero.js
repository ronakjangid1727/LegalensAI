import React, { useState } from 'react';
import { Paper, Typography, Button, Box, CircularProgress } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';

const Hero = ({ onFileSelect, loading }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState("");

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setFileName(file.name);
    }
  };

  const handleAnalyzeClick = () => {
    if (selectedFile) {
      onFileSelect(selectedFile);
    }
  };

  return (
    <Paper
      elevation={4}
      sx={{
        p: { xs: 3, sm: 5 },
        textAlign: 'center',
        mb: 4,
        position: 'relative',
        overflow: 'hidden',
        background: (theme) => `radial-gradient(circle, ${theme.palette.background.paper} 0%, #E3F2FD 100%)`,
        borderRadius: 0, // THIS IS THE FIX
      }}
    >
      <Box sx={{ zIndex: 2, position: 'relative' }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Clarity for Your Contracts.
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: '600px', mx: 'auto' }}>
          Get an instant analysis, risk score, and actionable advice on your legal documents.
        </Typography>

        <Box>
          <Button component="label" variant="outlined" color="secondary" startIcon={<UploadFileIcon />} sx={{ transition: 'all 0.3s', '&:hover': { transform: 'scale(1.05)', bgcolor: 'secondary.light' } }}>
            Select PDF Document
            <input type="file" hidden accept="application/pdf" onChange={handleFileChange} />
          </Button>
          {fileName && <Typography variant="body1" color="text.secondary" sx={{ mt: 1, fontStyle: 'italic' }}>{fileName}</Typography>}
        </Box>

        <Button
          variant="contained"
          size="large"
          color="secondary"
          onClick={handleAnalyzeClick}
          disabled={loading || !fileName}
          sx={{ mt: 2, py: 1.5, px: 5, color: 'primary.main', '&:hover': { transform: 'scale(1.05)', boxShadow: 8 } }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Analyze Document'}
        </Button>
      </Box>
    </Paper>
  );
};

export default Hero;