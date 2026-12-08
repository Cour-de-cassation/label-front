import React from 'react';
import format from 'string-template';
import { Box, Drawer, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import { CloseRounded } from '@mui/icons-material';
import { documentType } from 'src/types/document';
import { wordings } from 'src/wordings';
import { apiCaller, useApi } from 'src/api';
import { ErrorState } from 'src/components/ErrorState';
import { LoadingState } from 'src/components/LoadingState';
import { heights } from 'src/theme/layout';
import { fetchSettings } from 'src/utils/settings/fetchSettings';
import { AnnotationsDiffDetails } from './AnnotationsDiffDetails';

export type annotationDiffDocumentInfoType = {
  _id: string;
  documentNumber: documentType['documentNumber'];
  userName: documentType['userName'];
};

type AnnotationsDiffDrawerProps = {
  close: () => void;
  documentInfo: annotationDiffDocumentInfoType | undefined;
};

async function fetchAnnotationsDiff({ documentId }: { documentId: string | undefined }) {
  if (!documentId) {
    return { data: null, statusCode: 200 };
  }
  const [annotationsDiffDetails, settings] = await Promise.all([
    apiCaller.get<'annotationsDiffDetails'>('annotationsDiffDetails', { documentId }),
    fetchSettings(),
  ]);
  return { data: { annotationsDiffDetails: annotationsDiffDetails.data, settings: settings.data }, statusCode: 200 };
}

export function AnnotationsDiffDrawer({ close, documentInfo }: AnnotationsDiffDrawerProps) {
  const annotationsDiffInfo = useApi(fetchAnnotationsDiff, { documentId: documentInfo?._id });

  return (
    <Drawer
      anchor="right"
      open={!!documentInfo}
      onClose={close}
      sx={{ '& .MuiDrawer-paper': { top: heights.header, bottom: 0, height: 'auto', px: 8 } }}
    >
      <Stack
        direction="row"
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 4,
          pb: 3,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Box>
          <Typography variant="h1">{wordings.treatedDocumentsPage.table.annotationDiffDrawer.title}</Typography>
          {documentInfo && (
            <Typography variant="h3">
              {format(wordings.treatedDocumentsPage.table.annotationDiffDrawer.subtitle, {
                documentNumber: documentInfo.documentNumber,
                userName: documentInfo.userName,
              })}
            </Typography>
          )}
        </Box>
        <Tooltip arrow title={wordings.shared.cancel}>
          <IconButton color="neutral" onClick={close}>
            <CloseRounded />
          </IconButton>
        </Tooltip>
      </Stack>
      <Stack sx={{ width: 600, mt: 4, pb: 4, overflow: 'auto' }}>
        {annotationsDiffInfo.status === 'loading' && <LoadingState />}
        {annotationsDiffInfo.status === 'error' && (
          <ErrorState route="annotationsDiffDetails" errorCode={annotationsDiffInfo.statusCode} />
        )}
        {annotationsDiffInfo.status === 'success' && annotationsDiffInfo.data && (
          <AnnotationsDiffDetails
            annotationsDiffDetails={annotationsDiffInfo.data.annotationsDiffDetails}
            settings={annotationsDiffInfo.data.settings}
          />
        )}
      </Stack>
    </Drawer>
  );
}
