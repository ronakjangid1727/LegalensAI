import React from 'react';
import { Box, Typography, CircularProgress, Tooltip } from '@mui/material';

const TrustScore = ({ score, justification }) => {
  const scoreColor = score >= 80 ? 'success.main' : score >= 50 ? 'warning.main' : 'error.main';

  return (
    <Box sx={{ textAlign: 'center', my: 3 }}>
      <Tooltip title={justification} arrow>
        <Box sx={{ position: 'relative', display: 'inline-flex', mb: 1 }}>
          <CircularProgress variant="determinate" value={100} size={120} thickness={4} sx={{ color: 'grey.300' }} />
          <CircularProgress
            variant="determinate"
            value={score}
            size={120}
            thickness={4}
            sx={{ color: scoreColor, position: 'absolute', left: 0 }}
          />
          <Box sx={{ top: 0, left: 0, bottom: 0, right: 0, position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Typography variant="h4" component="div" fontWeight="bold">
              {`${Math.round(score)}%`}
            </Typography>
          </Box>
        </Box>
      </Tooltip>
      <Typography variant="h6" component="div">Trust Score</Typography>
    </Box>
  );
};

export default TrustScore;