import React from 'react';
import { Box, Typography } from '@mui/material';
import { splitTextAccordingToNewLine } from 'src/utils/splitTextAccordingToNewLine';

export function AnonymizedDocumentText({ text }: { text: string }) {
  return (
    <Box
      sx={{
        flex: 1,
        minHeight: 0,
        width: 1,
        maxWidth: 900,
        mt: 9,
        p: 2,
        overflowY: 'auto',
        bgcolor: 'document',
        borderRadius: 3,
      }}
    >
      {splitTextAccordingToNewLine(text).map((line, lineIndex) => (
        <Typography key={`${lineIndex + 1}-${line}`} variant="body2" sx={{ minHeight: 10 }}>
          {line}
        </Typography>
      ))}
    </Box>
  );
}
