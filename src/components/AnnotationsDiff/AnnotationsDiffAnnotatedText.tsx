import React from 'react';
import { Box, Typography } from '@mui/material';
import { annotationType } from 'src/types/annotation';
import { settingsType } from 'src/types/settings';
import { getColor, useDisplayMode } from 'src/theme';
import { getAnnotationCategoryColor } from 'src/utils/settings/getAnnotationCategoryColor';

type AnnotationsDiffAnnotatedTextProps = {
  text: string;
  textStart: number;
  annotation: annotationType | undefined;
  settings: settingsType;
};

export function AnnotationsDiffAnnotatedText({
  text,
  textStart,
  annotation,
  settings,
}: AnnotationsDiffAnnotatedTextProps) {
  const { displayMode } = useDisplayMode();

  if (!annotation) {
    return <Typography variant="body2">{text}</Typography>;
  }

  const annotationStartInText = annotation.start - textStart;
  const textBefore = annotationStartInText > 0 ? text.substring(0, annotationStartInText) : '';
  const textAfter = text.substring(annotationStartInText + annotation.text.length);
  const categoryColor = getColor(getAnnotationCategoryColor(annotation.category, settings, displayMode));

  return (
    <Box>
      <Typography variant="body2" component="span">
        {textBefore}
      </Typography>
      <Typography variant="body2" component="span" sx={{ bgcolor: categoryColor, px: '2px', borderRadius: '3px' }}>
        {annotation.text}
      </Typography>
      <Typography variant="body2" component="span">
        {textAfter}
      </Typography>
    </Box>
  );
}
