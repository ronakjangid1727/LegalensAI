import React, { useState } from 'react';
import axios from 'axios';
import { Container, createTheme, ThemeProvider, CssBaseline, Box, CircularProgress, Alert } from '@mui/material';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Results from './components/Results';
import Chatbot from './components/Chatbot';
import WhyUs from './components/WhyUs';

// A more refined theme for a professional look
const theme = createTheme({
  palette: {
    primary: { main: '#1D2B4D' }, // A deeper, more professional blue
    secondary: { main: '#00CBA9' }, // A vibrant, modern teal
    background: { default: '#F7F9FC', paper: '#FFFFFF' },
    text: { primary: '#1D2B4D', secondary: '#5A6472' },
  },
  typography: {
    fontFamily: 'Inter, "Helvetica", "Arial", sans-serif',
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    
  },
});

function App() {
  const [analysisResult, setAnalysisResult] = useState(null);
  const [fullDocText, setFullDocText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async (file) => {
    setLoading(true);
    setError('');
    setAnalysisResult(null);
    setFullDocText("");
    const formData = new FormData();
    formData.append('file', file);
    try {
  const response = await axios.post('https://legalens-ai-backend-326303767506.asia-south1.run.app/analyze', formData);
      setAnalysisResult(response.data.analysis);
      setFullDocText(response.data.full_text);
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Failed to analyze.';
      setError(errorMsg);
    }
    setLoading(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Hero onFileSelect={handleAnalyze} loading={loading} />
        
        {loading && <Box sx={{ display: 'flex', justifyContent: 'center', my: 8 }}><CircularProgress color="secondary" size={60} /></Box>}
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
        
        {!loading && !analysisResult && <WhyUs />}
        
        {analysisResult && <Results result={analysisResult} />}
      </Container>
      {analysisResult && <Chatbot docText={fullDocText} analysisJson={analysisResult} />}
    </ThemeProvider>
  );
}

export default App;