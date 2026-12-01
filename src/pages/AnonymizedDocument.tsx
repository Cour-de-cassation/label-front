import React from 'react';
import { useNavigate, useParams } from 'react-router';
import { ButtonWithIcon, customThemeType, Text, useCustomTheme } from 'src/pelta-design-system';
import { IconButton, Tooltip } from '@mui/material';
import { ChevronLeftRounded } from '@mui/icons-material';
import { HeaderSlot } from 'src/components/Header/HeaderSlot';
import { splitTextAccordingToNewLine } from 'src/utils/splitTextAccordingToNewLine';
import { heights } from 'src/theme/layout';
import { wordings } from 'src/wordings';
import { apiCaller, useApi } from 'src/api';
import { ErrorState } from 'src/components/ErrorState';
import { LoadingState } from 'src/components/LoadingState';

const LINE_MIN_HEIGHT = 10;
const TEXT_CONTENT_WIDTH = '900px';

export function AnonymizedDocument() {
  const { documentId = '' } = useParams<'documentId'>();
  const navigate = useNavigate();
  const theme = useCustomTheme();
  const styles = buildStyles(theme);
  const anonymizedDocumentTextInfo = useApi(
    (params: { documentId: string }) => apiCaller.get('anonymizedDocumentText', params),
    { documentId },
  );

  function renderContent() {
    switch (anonymizedDocumentTextInfo.status) {
      case 'loading':
        return <LoadingState />;
      case 'error':
        return <ErrorState route="anonymizedDocumentText" errorCode={anonymizedDocumentTextInfo.statusCode} />;
    }

    const anonymizedDocumentText = anonymizedDocumentTextInfo.data;
    const splittedTextByLine = splitTextAccordingToNewLine(anonymizedDocumentText);

    return (
      <div style={styles.container}>
        <div style={styles.documentHeaderContainer}></div>
        <div style={styles.documentContainer}>
          <div style={styles.documentTextContainer}>
            <table style={styles.documentTextTable}>
              {splittedTextByLine.map((line, lineIndex) => (
                <tr key={`${lineIndex + 1}-${line}`}>
                  <td style={styles.lineCell}>
                    <Text variant="body2">{line}</Text>
                  </td>
                </tr>
              ))}
            </table>
          </div>
        </div>
        <div style={styles.documentFooterContainer}>
          <ButtonWithIcon
            iconName="copy"
            onClick={() => copyToClipboard(anonymizedDocumentText)}
            text={wordings.shared.copyToClipboard}
          />
        </div>
      </div>
    );
  }

  return (
    <>
      <HeaderSlot>
        <Tooltip arrow title={wordings.shared.back}>
          <IconButton color="neutral" onClick={() => navigate(-1)}>
            <ChevronLeftRounded />
          </IconButton>
        </Tooltip>
      </HeaderSlot>
      {renderContent()}
    </>
  );
}

async function copyToClipboard(text: string) {
  await navigator.clipboard.writeText(text);
}

function buildStyles(theme: customThemeType) {
  return {
    container: {
      display: 'flex',
      flexDirection: 'column',
    },
    documentHeaderContainer: {
      height: heights.anonymizedDocumentHeader,
    },
    documentContainer: {
      width: '100vw',
      maxWidth: TEXT_CONTENT_WIDTH,
      margin: '0 auto',
    },
    documentTextContainer: {
      height: heights.anonymizedDocument,
      overflowY: 'auto',
      backgroundColor: theme.colors.document,
      borderRadius: theme.shape.borderRadius.m,
    },
    documentTextTable: {
      padding: theme.spacing * 2,
    },
    documentFooterContainer: {
      display: 'flex',
      height: heights.anonymizedDocumentFooter,
      paddingRight: theme.spacing * 2,
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    lineCell: {
      height: LINE_MIN_HEIGHT,
    },
  } as const;
}
