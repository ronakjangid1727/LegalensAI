import React from 'react';
import { Paper, Typography, Tooltip } from '@mui/material';

const createHighlightedHTML = (fullText, clauses) => {
  if (!clauses) return { __html: fullText };
  let highlightedText = fullText;
  clauses.forEach(clause => {
    const escapedClauseText = clause.clause_text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escapedClauseText, 'g');
    const highlightSpan = `<span class="highlight-${clause.category}" title="${clause.explanation}">${clause.clause_text}</span>`;
    highlightedText = highlightedText.replace(regex, highlightSpan);
  });
  return { __html: highlightedText };
};

const DocumentViewer = ({ fullText, clauses }) => {
  if (!clauses || clauses.length === 0) {
    return <Typography>No clauses were identified for highlighting.</Typography>;
  }

  return (
    <Paper variant="outlined" sx={{ p: 3, maxHeight: '600px', overflowY: 'auto', whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>
      <Typography component="div" dangerouslySetInnerHTML={createHighlightedHTML(fullText, clauses)} />
    </Paper>
  );
};

export default DocumentViewer;