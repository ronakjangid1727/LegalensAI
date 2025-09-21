import React from 'react';
import { Box, Typography, Paper, Grid, Divider } from '@mui/material';
import BalanceIcon from '@mui/icons-material/Balance';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import PropTypes from 'prop-types';

const ComparisonGuide = ({ comparisons }) => {
  if (!comparisons || comparisons.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h6">No comparison data available for this document.</Typography>
        <Typography color="text.secondary">The AI could not identify standard comparable clauses.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="primary">Clause Comparison</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Here’s how the key terms in your document stack up against standard practices in India.
      </Typography>
      {comparisons.map((item, index) => (
        <Paper key={index} variant="outlined" sx={{ p: 2, mb: 2, borderRadius: '12px' }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>{item.topic}</Typography>
          <Divider sx={{ mb: 2 }} />
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <FactCheckIcon color="action" sx={{ mr: 1 }} />
                <Typography variant="subtitle2" fontWeight="bold">Your Document:</Typography>
              </Box>
              <Typography variant="body1">{item.your_document}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <BalanceIcon color="action" sx={{ mr: 1 }} />
                <Typography variant="subtitle2" fontWeight="bold">Market Standard:</Typography>
              </Box>
              <Typography variant="body1">{item.market_standard}</Typography>
            </Grid>
          </Grid>
        </Paper>
      ))}
    </Box>
  );
};

ComparisonGuide.propTypes = {
  comparisons: PropTypes.arrayOf(PropTypes.shape({
    topic: PropTypes.string,
    your_document: PropTypes.string,
    market_standard: PropTypes.string,
  })),
};

export default ComparisonGuide;