import React, { useState } from 'react';
import { Paper, Box, Tabs, Tab, List, ListItem, ListItemText, Divider, Typography } from '@mui/material';
import TrustScore from './TrustScore';
import FixItGuide from './FixItGuide';
import ComparisonGuide from './ComparisonGuide';

const TabPanel = (props) => {
  const { children, value, index } = props;
  return (<div hidden={value !== index}>{value === index && <Box sx={{ p: { xs: 2, sm: 3 } }}>{children}</Box>}</div>);
};

const Results = ({ result }) => {
  const [tabValue, setTabValue] = useState(0);

  if (!result) return null;

  const { critical_amounts, ...other_details } = result.key_details;

  return (
    <Paper 
      elevation={4} 
      sx={{ 
        mt: 4, 
        overflow: 'hidden', 
        animation: 'fadeIn 0.8s ease-out',
        borderRadius: '16px', // THIS IS THE FIX
      }}
    >
      <TrustScore score={result.trust_score} justification={result.score_justification} />
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={tabValue} onChange={(e, val) => setTabValue(val)} centered textColor="primary" indicatorColor="secondary">
          <Tab label="Summary & Details" />
          <Tab label="Red Flags & Fixes" />
          <Tab label="Comparison" />
        </Tabs>
      </Box>

      <TabPanel value={tabValue} index={0}>
        <Typography variant="h5" gutterBottom color="primary">Smart Summary</Typography>
        <Typography paragraph sx={{color: 'text.secondary'}}>{result.summary}</Typography>
        <Divider sx={{ my: 3 }} />
        <Typography variant="h5" gutterBottom color="primary">Key Details</Typography>
        <List>
          {Object.entries(other_details).map(([key, value]) => (
            <ListItem key={key} divider>
              <ListItemText 
                primary={key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} 
                secondary={Array.isArray(value) ? value.join(', ') : String(value)} 
              />
            </ListItem>
          ))}
          {critical_amounts && critical_amounts.map((item, index) => (
             <ListItem key={`amount-${index}`} divider>
              <ListItemText 
                primary={item.label}
                secondary={item.value} 
              />
            </ListItem>
          ))}
        </List>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <FixItGuide clauses={result.clauses} />
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <ComparisonGuide comparisons={result.standard_comparison} />
      </TabPanel>
    </Paper>
  );
};

export default Results;