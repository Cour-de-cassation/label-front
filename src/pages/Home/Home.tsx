import React from 'react';
import { useApi } from 'src/api';
import { ErrorState } from 'src/components/ErrorState';
import { LoadingState } from 'src/components/LoadingState';
import { fetchSettings } from 'src/utils/settings/fetchSettings';
import { DocumentsDataFetcher } from './DocumentsDataFetcher';
import { DocumentSwitcher } from './DocumentSwitcher';

const MAX_NUMBER_OF_CHOICES = 3;

export function Home() {
  const settingsInfo = useApi(fetchSettings, {});

  if (settingsInfo.status === 'loading') {
    return <LoadingState />;
  }
  if (settingsInfo.status === 'error') {
    return <ErrorState route="settings" errorCode={settingsInfo.statusCode} />;
  }

  return (
    <DocumentsDataFetcher documentsMaxCount={MAX_NUMBER_OF_CHOICES}>
      {({ documentsForUser, fetchNewDocumentsForUser }) => (
        <DocumentSwitcher
          choices={documentsForUser}
          fetchNewDocumentsForUser={fetchNewDocumentsForUser}
          settings={settingsInfo.data}
        />
      )}
    </DocumentsDataFetcher>
  );
}
