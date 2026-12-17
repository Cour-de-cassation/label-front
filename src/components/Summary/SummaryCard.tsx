import React from 'react';
import { Stack, Typography } from '@mui/material';
import { boxShadow } from 'src/theme/constants';
import { documentStatusType } from 'src/types/document';
import { wordings } from 'src/wordings';

const SUMMARY_FIELDS = [
  { status: 'free', wording: 'freeDocuments' },
  { status: 'pending', wording: 'pendingDocuments' },
  { status: 'saved', wording: 'savedDocuments' },
  { status: 'done', wording: 'doneDocuments' },
  { status: 'locked', wording: 'lockedDocuments' },
] as const satisfies Array<{ status: documentStatusType; wording: keyof typeof wordings.summaryPage.box.fields }>;

export function SummaryCard({ documentsCounts }: { documentsCounts: Record<documentStatusType, number> }) {
  return (
    <Stack spacing={2} sx={{ width: 350, p: 4, borderRadius: 2, boxShadow: boxShadow.minor.out }}>
      {SUMMARY_FIELDS.map(({ status, wording }) => (
        <Stack key={status} direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography>{wordings.summaryPage.box.fields[wording]}</Typography>
          <Typography>{documentsCounts[status]}</Typography>
        </Stack>
      ))}
    </Stack>
  );
}
