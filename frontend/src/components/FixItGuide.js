import React from 'react';
import { Box, Typography, Paper, Grid, Divider } from '@mui/material';
import GppGoodIcon from '@mui/icons-material/GppGood';
import GppMaybeIcon from '@mui/icons-material/GppMaybe';
import GppBadIcon from '@mui/icons-material/GppBad';

const categoryIcon = {
  red: <GppBadIcon color="error" sx={{ mr: 1 }} />,
  yellow: <GppMaybeIcon color="warning" sx={{ mr: 1 }} />,
  green: <GppGoodIcon color="success" sx={{ mr: 1 }} />,
};

const FixItGuide = ({ clauses }) => {
  const problematicClauses = clauses.filter(c => c.category === 'red' || c.category === 'yellow');

  if (problematicClauses.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <GppGoodIcon color="success" sx={{ fontSize: 40, mb: 2 }} />
        <Typography variant="h6">Great news! No significant red flags were found in this document.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      {problematicClauses.map((clause, index) => (
        <Box key={index} sx={{ mb: 2 }}>
          <Paper variant="outlined" sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              {categoryIcon[clause.category]}
              <Typography variant="overline" sx={{ fontWeight: 'bold' }}>
                {clause.category.toUpperCase()} FLAG
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'text.secondary', mb: 2 }}>
              "{clause.clause_text}"
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" fontWeight="bold">What it means:</Typography>
                <Typography variant="body2">{clause.explanation}</Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" fontWeight="bold">How to fix it:</Typography>
                <Typography variant="body2">{clause.suggested_fix}</Typography>
              </Grid>
            </Grid>
          </Paper>
        </Box>
      ))}
    </Box>
  );
};

export default FixItGuide;