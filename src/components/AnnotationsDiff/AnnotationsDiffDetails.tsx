import React from 'react';
import { Stack } from '@mui/material';
import { apiRouteOutType } from 'src/api/apiRouteType';
import { settingsType } from 'src/types/settings';
import { AnnotationsDiffAnnotatedText } from './AnnotationsDiffAnnotatedText';

type AnnotationsDiffDetailsType = apiRouteOutType<'get', 'annotationsDiffDetails'>;

type AnnotationsDiffDetailsProps = {
  annotationsDiffDetails: AnnotationsDiffDetailsType;
  settings: settingsType;
};

function sortAnnotationsDiffDetails(annotationsDiffDetails: AnnotationsDiffDetailsType) {
  return [
    ...annotationsDiffDetails.addedAnnotations.map(({ text, textStart, addedAnnotation }) => ({
      text,
      textStart,
      annotationBefore: undefined,
      annotationAfter: addedAnnotation,
    })),
    ...annotationsDiffDetails.deletedAnnotations.map(({ text, textStart, deletedAnnotation }) => ({
      text,
      textStart,
      annotationBefore: deletedAnnotation,
      annotationAfter: undefined,
    })),
    ...annotationsDiffDetails.categoryChangedAnnotations,
    ...annotationsDiffDetails.resizedBiggerAnnotations,
    ...annotationsDiffDetails.resizedSmallerAnnotations,
  ].sort((a, b) => a.textStart - b.textStart);
}

export function AnnotationsDiffDetails({ annotationsDiffDetails, settings }: AnnotationsDiffDetailsProps) {
  return (
    <Stack sx={{ width: 1, py: 3, bgcolor: 'document', borderRadius: 3 }}>
      {sortAnnotationsDiffDetails(annotationsDiffDetails).map(
        ({ text, textStart, annotationBefore, annotationAfter }) => (
          <Stack key={`${annotationBefore?.start}-${annotationAfter?.start}`} sx={{ px: 3, mb: 2 }}>
            <Stack sx={{ opacity: 0.5 }}>
              <AnnotationsDiffAnnotatedText
                text={text}
                textStart={textStart}
                annotation={annotationBefore}
                settings={settings}
              />
            </Stack>
            <AnnotationsDiffAnnotatedText
              text={text}
              textStart={textStart}
              annotation={annotationAfter}
              settings={settings}
            />
          </Stack>
        ),
      )}
    </Stack>
  );
}
