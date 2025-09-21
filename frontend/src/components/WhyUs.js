import React from 'react';
import { Box, Typography, Paper, Grid, Container } from '@mui/material';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';
import ChatIcon from '@mui/icons-material/Chat';

const features = [
  { 
    icon: <SpeedIcon sx={{ fontSize: 40 }} />, 
    title: "Instant Clarity", 
    text: "Don't wait days. Get an AI-powered analysis of your legal documents in seconds." 
  },
  { 
    icon: <SecurityIcon sx={{ fontSize: 40 }} />, 
    title: "Identify Risks", 
    text: "Our Trust Score helps you spot unfair clauses before you sign." 
  },
  { 
    icon: <ChatIcon sx={{ fontSize: 40 }} />, 
    title: "Ask Anything", 
    text: "Use our intelligent chatbot to get plain-English answers to any question." 
  }
];

const WhyUs = () => {
  return (
    <Box sx={{ my: 8, animation: 'fadeIn 0.8s ease-out' }}>
      <Container maxWidth="lg">
        <Typography 
          variant="h4" 
          component="h2" 
          textAlign="center" 
          gutterBottom
        >
          Sign with Confidence
        </Typography>
        
        <Typography 
          variant="h6" 
          color="text.secondary" 
          textAlign="center" 
          sx={{ mb: 6 }}
        >
          Legalens AI is your personal guide through complex legal jargon.
        </Typography>

        <Grid 
          container 
          spacing={4} 
          justifyContent="center" 
          alignItems="center"
        >
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Paper
                variant="outlined"
                sx={{
                  width: "100%",
                  maxWidth: 320,     // a little wider
                  height: 220,       // shorter height → rectangle
                  borderRadius: 4,   // 🔹 rounded corners
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderColor: 'rgba(0, 0, 0, 0.1)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 24px rgba(0,0,0,0.08)',
                    borderColor: 'secondary.main',
                  },
                  p: 3,
                  mx: "auto"
                }}
              >
                <Box sx={{ color: 'secondary.main', mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography 
                  variant="h6" 
                  fontWeight="bold" 
                  sx={{ mb: 1 }}
                >
                  {feature.title}
                </Typography>
                <Typography 
                  variant="body2" 
                  color="text.secondary"
                >
                  {feature.text}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default WhyUs;
