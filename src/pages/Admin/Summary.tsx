import React from 'react';
import { Stack, Typography } from '@mui/material';
import { apiCaller, useApi } from 'src/api';
import { RefreshButton } from 'src/components/RefreshButton';
import { ErrorState } from 'src/components/ErrorState';
import { LoadingState } from 'src/components/LoadingState';
import { SummaryCard } from 'src/components/Summary/SummaryCard';
import { wordings } from 'src/wordings';

export function Summary() {
  const summaryInfo = useApi(() => apiCaller.get<'counts'>('counts'), {});

  if (summaryInfo.status === 'loading') {
    return <LoadingState />;
  }
  if (summaryInfo.status === 'error') {
    return <ErrorState route="counts" errorCode={summaryInfo.statusCode} />;
  }

  return (
    <Stack sx={{ flex: 1 }}>
      <Stack direction="row" sx={{ justifyContent: 'flex-end', pt: 5, pr: 4 }}>
        <RefreshButton onClick={summaryInfo.refetch} isLoading={summaryInfo.isRefetching} />
      </Stack>
      <Stack sx={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Typography variant="h1" sx={{ fontSize: 50, mb: 7 }}>
          {wordings.summaryPage.welcomeMessage}
        </Typography>
        <SummaryCard documentsCounts={summaryInfo.data.documents} />
      </Stack>
    </Stack>
  );
}
