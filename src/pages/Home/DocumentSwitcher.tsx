import React, { useState } from 'react';
import { annotationType } from 'src/types/annotation';
import { assignationType } from 'src/types/assignation';
import { documentType } from 'src/types/document';
import { settingsType } from 'src/types/settings';
import { apiCaller } from '../../api';
import { buildAnnotationsCommitter } from '../../services/annotatorState';
import { heights } from '../../theme/layout';
import { DocumentSelector } from './DocumentSelector';
import { HomeDocumentAnnotator } from './HomeDocumentAnnotator';
import { computeFilteredSettings } from 'src/utils/settings/computeFilteredSettings';
import { getNextStatus } from 'src/utils/document/getNextStatus';

export { DocumentSwitcher };

type documentStateType =
  | {
      kind: 'annotating';
      choice: {
        document: documentType;
        annotations: annotationType[];
        assignationId: assignationType['_id'];
      };
    }
  | { kind: 'selecting' };

function DocumentSwitcher(props: {
  choices: Array<{
    document: documentType;
    annotations: annotationType[];
    assignationId: assignationType['_id'];
  }>;
  fetchNewDocumentsForUser: () => void;
  settings: settingsType;
}) {
  const [documentState, setDocumentState] = useState<documentStateType>(() => computeInitialDocumentState());
  const styles = buildStyles();

  return <div style={styles.documentSwitcher}>{renderPage()}</div>;

  function renderPage() {
    switch (documentState.kind) {
      case 'annotating':
        const settingsForDocument = computeFilteredSettings(
          props.settings,
          documentState.choice.document.decisionMetadata.categoriesToOmit,
          documentState.choice.document.decisionMetadata.additionalTermsToAnnotate,
          documentState.choice.document.decisionMetadata.motivationOccultation,
        );
        return (
          <HomeDocumentAnnotator
            assignationId={documentState.choice.assignationId}
            committer={buildAnnotationsCommitter()}
            settings={settingsForDocument}
            document={documentState.choice.document}
            annotations={documentState.choice.annotations}
            fetchNewDocumentsForUser={props.fetchNewDocumentsForUser}
          />
        );
      case 'selecting':
        return (
          <DocumentSelector choices={props.choices} onSelectDocument={onSelectDocument} settings={props.settings} />
        );
    }
  }

  function buildStyles() {
    return {
      documentSwitcher: {
        display: 'flex',
        flexDirection: 'column',
        height: `calc(100vh - ${heights.header})`,
        width: '100vw',
      },
    } as const;
  }

  function computeInitialDocumentState(): documentStateType {
    const savedDocumentForUser = props.choices.find(({ document }) => document.status === 'saved');
    if (savedDocumentForUser) {
      return { kind: 'annotating', choice: savedDocumentForUser };
    } else {
      return { kind: 'selecting' };
    }
  }

  async function onSelectDocument(choice: {
    document: documentType;
    annotations: annotationType[];
    assignationId: assignationType['_id'];
  }) {
    try {
      const documentStatus = (
        await apiCaller.get<'documentStatus'>('documentStatus', {
          documentId: choice.document._id,
        })
      ).data;

      if (documentStatus !== 'pending') {
        return window.location.reload();
      }

      try {
        await apiCaller.post<'treatmentActivity'>('treatmentActivity', {
          assignationId: choice.assignationId,
          isActive: false,
        });

        const nextStatus = getNextStatus({
          status: documentStatus,
          route: choice.document.route,
        });
        const { data: updatedDocument } = await apiCaller.post<'updateDocumentStatus'>('updateDocumentStatus', {
          documentId: choice.document._id,
          status: nextStatus,
        });
        setDocumentState({
          kind: 'annotating',
          choice: { ...choice, document: { ...updatedDocument } },
        });
      } catch (error) {
        console.warn(error);
        return window.location.reload();
      }
    } catch (error) {
      console.warn(error);
    }
  }
}
