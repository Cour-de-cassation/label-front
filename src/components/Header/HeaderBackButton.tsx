import React from 'react';
import { useNavigate } from 'react-router';
import { IconButton, Tooltip } from '@mui/material';
import { ChevronLeftRounded } from '@mui/icons-material';
import { wordings } from 'src/wordings';

export function HeaderBackButton() {
  const navigate = useNavigate();

  return (
    <Tooltip arrow title={wordings.shared.back}>
      <IconButton color="neutral" onClick={() => navigate(-1)}>
        <ChevronLeftRounded />
      </IconButton>
    </Tooltip>
  );
}
