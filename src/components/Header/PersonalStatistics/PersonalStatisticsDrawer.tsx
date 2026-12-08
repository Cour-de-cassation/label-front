import React from 'react';
import { Box, Drawer, IconButton, Tooltip, Typography } from '@mui/material';
import { CloseRounded } from '@mui/icons-material';
import { apiCaller, useApi } from 'src/api';
import { ErrorState } from 'src/components/ErrorState';
import { LoadingState } from 'src/components/LoadingState';
import { heights } from 'src/theme/layout';
import { wordings } from '../../../wordings';
import { PersonalStatisticsTable } from './PersonalStatisticsTable';

type PersonalStatisticsDrawerProps = {
  close: () => void;
  isOpen: boolean;
};

async function fetchPersonalStatistics({ isOpen }: { isOpen: boolean }) {
  if (!isOpen) {
    return { data: null, statusCode: 200 };
  }
  return apiCaller.get('personalStatistics');
}

export function PersonalStatisticsDrawer({ close, isOpen }: PersonalStatisticsDrawerProps) {
  const personalStatisticsInfo = useApi(fetchPersonalStatistics, { isOpen });

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={close}
      sx={{ '& .MuiDrawer-paper': { top: heights.header, bottom: 0, height: 'auto', px: 8 } }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 4,
          pb: 3,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Typography variant="h1">{wordings.shared.personalStatisticsDrawer.title}</Typography>
        <Tooltip arrow title={wordings.shared.cancel}>
          <IconButton color="neutral" onClick={close}>
            <CloseRounded />
          </IconButton>
        </Tooltip>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', width: 600, overflow: 'auto', pb: 4 }}>
        <Box sx={{ pt: 6 }}>
          <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 3 }}>
            {wordings.statisticsPage.treatedDecisions}
          </Typography>
          <Box>
            {personalStatisticsInfo.status === 'loading' && <LoadingState />}
            {personalStatisticsInfo.status === 'error' && (
              <ErrorState route="personalStatistics" errorCode={personalStatisticsInfo.statusCode} />
            )}
            {personalStatisticsInfo.status === 'success' && personalStatisticsInfo.data && (
              <PersonalStatisticsTable personalStatistics={personalStatisticsInfo.data} />
            )}
          </Box>
        </Box>
      </Box>
    </Drawer>
  );
}
