import React, { ChangeEvent, FormEvent, useState } from 'react';
import { IconButton, Stack, TextField, Tooltip } from '@mui/material';
import { SearchRounded } from '@mui/icons-material';
import { wordings } from 'src/wordings';

type DocumentNumberTextInputProps = {
  onChange: (decisionNumber: number | undefined) => void;
  value: number | undefined;
};

export function DocumentNumberTextInput({ onChange, value }: DocumentNumberTextInputProps) {
  const [decisionNumber, setDecisionNumber] = useState<number | undefined>(value);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onChange(decisionNumber);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const parsedValue = parseInt(event.target.value, 10);
    setDecisionNumber(isNaN(parsedValue) ? undefined : parsedValue);
  }

  return (
    <Stack component="form" direction="row" onSubmit={handleSubmit} sx={{ alignItems: 'center', gap: 1, mr: 2 }}>
      <TextField
        variant="standard"
        name="decisionNumber"
        value={decisionNumber ?? ''}
        onChange={handleChange}
        placeholder={wordings.business.decisionNumberPlaceholder}
      />
      <Tooltip arrow title={wordings.business.decisionNumberHint}>
        <IconButton color="neutral" type="submit">
          <SearchRounded />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}
