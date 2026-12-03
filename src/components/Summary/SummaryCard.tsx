import React from 'react';
import { Stack, Typography } from '@mui/material';
import { apiRouteOutType } from 'src/api/apiRouteType';
import { boxShadow } from 'src/theme/constants';
import { wordings } from 'src/wordings';

type SummaryData = apiRouteOutType<'get', 'summary'>;

const SUMMARY_FIELDS = [
  'freeDocuments',
  'pendingDocuments',
  'savedDocuments',
  'doneDocuments',
  'lockedDocuments',
] as const satisfies Array<keyof SummaryData>;

export function SummaryCard({ summary }: { summary: SummaryData }) {
  return (
    <Stack spacing={2} sx={{ width: 350, p: 4, borderRadius: 2, boxShadow: boxShadow.minor.out }}>
      {SUMMARY_FIELDS.map((field) => (
        <Stack key={field} direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography>{wordings.summaryPage.box.fields[field]}</Typography>
          <Typography>{summary[field]}</Typography>
        </Stack>
      ))}
    </Stack>
  );
}
