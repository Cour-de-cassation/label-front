import React from 'react';
import { Button } from '@mui/material';
import { ContentCopyRounded } from '@mui/icons-material';
import { useAlert } from 'src/services/alert';
import { wordings } from 'src/wordings';

export function AnonymizedDocumentCopyButton({ text }: { text: string }) {
  const { displayAlert } = useAlert();

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(text);
      displayAlert({ variant: 'success', text: wordings.shared.copyToClipboardSuccess, autoHide: true });
    } catch (error) {
      displayAlert({ variant: 'alert', text: wordings.shared.copyToClipboardFailed, autoHide: true });
      console.warn(error);
    }
  }

  return (
    <Button variant="contained" color="neutral" startIcon={<ContentCopyRounded />} onClick={copyToClipboard}>
      {wordings.shared.copyToClipboard}
    </Button>
  );
}
