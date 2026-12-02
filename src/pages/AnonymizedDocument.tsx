import React from 'react';
import { useParams } from 'react-router';
import { Stack } from '@mui/material';
import { HeaderSlot } from 'src/components/Header/HeaderSlot';
import { HeaderBackButton } from 'src/components/Header/HeaderBackButton';
import { apiCaller, useApi } from 'src/api';
import { ErrorState } from 'src/components/ErrorState';
import { LoadingState } from 'src/components/LoadingState';
import { AnonymizedDocumentText } from 'src/components/AnonymizedDocument/AnonymizedDocumentText';
import { AnonymizedDocumentCopyButton } from 'src/components/AnonymizedDocument/AnonymizedDocumentCopyButton';

export function AnonymizedDocument() {
  const { documentId = '' } = useParams<'documentId'>();
  const anonymizedDocumentTextInfo = useApi(
    (params: { documentId: string }) => apiCaller.get('anonymizedDocumentText', params),
    { documentId },
  );

  return (
    <>
      <HeaderSlot>
        <HeaderBackButton />
      </HeaderSlot>
      {anonymizedDocumentTextInfo.status === 'loading' && <LoadingState />}
      {anonymizedDocumentTextInfo.status === 'error' && (
        <ErrorState route="anonymizedDocumentText" errorCode={anonymizedDocumentTextInfo.statusCode} />
      )}
      {anonymizedDocumentTextInfo.status === 'success' && (
        <Stack sx={{ flex: 1, minHeight: 0, alignItems: 'center' }}>
          <AnonymizedDocumentText text={anonymizedDocumentTextInfo.data} />
          <Stack direction="row" sx={{ alignSelf: 'stretch', justifyContent: 'flex-end', p: 2 }}>
            <AnonymizedDocumentCopyButton text={anonymizedDocumentTextInfo.data} />
          </Stack>
        </Stack>
      )}
    </>
  );
}
