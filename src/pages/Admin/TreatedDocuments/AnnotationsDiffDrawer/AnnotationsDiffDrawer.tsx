import { Drawer, useCustomTheme } from 'src/pelta-design-system';
import React from 'react';
import format from 'string-template';
import { documentType } from 'src/types/document';
import { wordings } from '../../../../wordings';
import { apiCaller, useApi } from 'src/api';
import { ErrorState } from 'src/components/ErrorState';
import { LoadingState } from 'src/components/LoadingState';
import { fetchSettings } from 'src/utils/settings/fetchSettings';
import { AnnotationsDiffDetails } from './AnnotationsDiffDetails';

export type annotationDiffDocumentInfoType = {
  _id: string;
  documentNumber: documentType['documentNumber'];
  userName: string;
};

export function AnnotationsDiffDrawer(props: {
  close: () => void;
  documentInfo: annotationDiffDocumentInfoType | undefined;
}) {
  const theme = useCustomTheme();
  const styles = buildStyles();

  const subtitle = props.documentInfo
    ? format(wordings.treatedDocumentsPage.table.annotationDiffDrawer.subtitle, {
        documentNumber: props.documentInfo.documentNumber,
        userName: props.documentInfo.userName,
      })
    : undefined;

  return (
    <Drawer
      onClose={props.close}
      title={wordings.treatedDocumentsPage.table.annotationDiffDrawer.title}
      subtitle={subtitle}
      isOpen={!!props.documentInfo}
    >
      <div style={styles.drawer}>
        {!!props.documentInfo ? <AnnotationsDiffDrawerContent documentId={props.documentInfo._id} /> : undefined}
      </div>
    </Drawer>
  );

  function buildStyles() {
    return {
      drawer: {
        display: 'flex',
        flexDirection: 'column' as const,
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: theme.spacing * 4,
        width: 600,
      },
    } as const;
  }
}

function AnnotationsDiffDrawerContent({ documentId }: { documentId: string }) {
  const annotationsDiffDetailsInfo = useApi(
    (params: { documentId: string }) => apiCaller.get<'annotationsDiffDetails'>('annotationsDiffDetails', params),
    { documentId },
  );
  const settingsInfo = useApi(fetchSettings, {});

  if (annotationsDiffDetailsInfo.status === 'error') {
    return <ErrorState route="annotationsDiffDetails" errorCode={annotationsDiffDetailsInfo.statusCode} />;
  }
  if (settingsInfo.status === 'error') {
    return <ErrorState route="settings" errorCode={settingsInfo.statusCode} />;
  }
  if (annotationsDiffDetailsInfo.status === 'loading' || settingsInfo.status === 'loading') {
    return <LoadingState />;
  }

  return (
    <AnnotationsDiffDetails annotationsDiffDetails={annotationsDiffDetailsInfo.data} settings={settingsInfo.data} />
  );
}
