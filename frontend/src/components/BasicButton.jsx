import * as React from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default function BasicButton({ label='click me', color='primary', onClick}) {
  return (
    <Stack spacing={2} direction="row">
     
      <Button variant="contained" color={color} onClick={onClick}>{label}</Button>
     
    </Stack>
  );
}
