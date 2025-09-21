import React, { useState, useEffect, useRef, memo } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { Fab, Paper, Box, TextField, IconButton, Typography, CircularProgress } from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import SendIcon from '@mui/icons-material/Send';
import CloseIcon from '@mui/icons-material/Close';

// Define the theme at the top so it can be used by ChatBubble
const theme = {
  typography: {
    body2: {
      fontSize: '0.875rem',
      fontFamily: 'Inter, "Helvetica", "Arial", sans-serif',
      fontWeight: 400,
      lineHeight: 1.43,
    }
  }
};

// Memoized ChatBubble component to prevent re-rendering on parent state changes
const ChatBubble = memo(({ msg }) => (
  <Box sx={{ display: 'flex', justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start', mb: 2, animation: 'fadeIn 0.5s' }}>
    <Paper
      elevation={2}
      sx={{
        p: 1.5,
        pl: msg.type === 'bot' ? 2 : 1.5,
        pr: msg.type === 'user' ? 2 : 1.5,
        borderRadius: msg.type === 'user' ? '20px 20px 5px 20px' : '20px 20px 20px 5px',
        bgcolor: msg.type === 'user' ? 'primary.main' : 'white',
        color: msg.type === 'user' ? 'white' : 'text.primary',
        maxWidth: '85%',
      }}
    >
      <Box sx={{
        '& p': { margin: 0, ...theme.typography.body2 },
        '& ul': { my: 1, pl: 2 },
        '& li': { mb: 0.5 }
      }}>
         <ReactMarkdown>{msg.text}</ReactMarkdown>
      </Box>
    </Paper>
  </Box>
));

const Chatbot = ({ docText, analysisJson }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && chatHistory.length === 0) {
      setChatHistory([
        { type: 'bot', text: 'Hello! I am LegalSaathi. How can I help you with this document?' }
      ]);
    }
  }, [isOpen, chatHistory.length]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, loading]);

  const handleSend = async () => {
    if (!question.trim()) return;
    const newHistory = [...chatHistory, { type: 'user', text: question }];
    setChatHistory(newHistory);
    const currentQuestion = question;
    setQuestion('');
    setLoading(true);

    try {
  const response = await axios.post('https://legalens-ai-backend-326303767506.asia-south1.run.app/ask', {
        doc_text: docText,
        analysis_json: analysisJson,
        question: currentQuestion,
      });
      setChatHistory(prev => [...prev, { type: 'bot', text: response.data.answer }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { type: 'bot', text: 'Sorry, I encountered an error.' }]);
    }
    setLoading(false);
  };

  const TypingIndicator = () => (
    <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: 2, animation: 'fadeIn 0.5s' }}>
      <Paper elevation={2} sx={{ p: 1.5, borderRadius: '20px 20px 20px 5px', bgcolor: 'white', color: 'text.primary' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <CircularProgress size={20} sx={{ mr: 1 }} />
          <Typography variant="body2">LegalSaathi is typing...</Typography>
        </Box>
      </Paper>
    </Box>
  );

  if (!isOpen) {
    return (
      <Fab color="secondary" sx={{ position: 'fixed', bottom: 32, right: 32, transition: 'transform 0.3s', '&:hover': { transform: 'scale(1.1)' } }} onClick={() => setIsOpen(true)}>
        <ChatIcon />
      </Fab>
    );
  }

  return (
    <Paper elevation={8} sx={{ position: 'fixed', bottom: 32, right: 32, width: {xs: '90%', sm: 380}, height: {xs: '70%', sm: 550}, display: 'flex', flexDirection: 'column', borderRadius: '16px', animation: 'fadeIn 0.5s', overflow: 'hidden' }}>
      <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight="bold">LegalSaathi</Typography>
        <IconButton onClick={() => setIsOpen(false)} size="small"><CloseIcon sx={{ color: 'white' }} /></IconButton>
      </Box>
      <Box sx={{ flexGrow: 1, p: 2, overflowY: 'auto', bgcolor: 'background.default' }}>
        {chatHistory.map((msg, index) => <ChatBubble key={index} msg={msg} />)}
        {loading && <TypingIndicator />}
        <div ref={chatEndRef} />
      </Box>
      <Box sx={{ p: 1, display: 'flex', borderTop: 1, borderColor: 'grey.300', alignItems: 'center', bgcolor: 'white' }}>
        <TextField
          fullWidth
          size="small"
          variant="outlined"
          placeholder="Ask a question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: '20px', pr: 0.5 } }}
        />
        <IconButton color="primary" onClick={handleSend} disabled={loading}><SendIcon /></IconButton>
      </Box>
    </Paper>
  );
};

export default Chatbot;

