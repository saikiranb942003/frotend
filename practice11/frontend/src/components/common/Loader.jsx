import React from 'react';
import { Box, CircularProgress } from '@mui/material';

const Loader = () => (
  <Box
    display="flex"
    justifyContent="center"
    alignItems="center"
    height="100px"
    mt={2}
  >
    <CircularProgress />
  </Box>
);

export default Loader;
