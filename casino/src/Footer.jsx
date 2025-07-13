import { Box, Typography, Link, Stack } from '@mui/material';

export default function Footer() {
  return (
    <Box sx={{ bgcolor: '#181A20', color: 'gray', py: 3, mt: 4 }}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} justifyContent="center" alignItems="center">
        <Typography variant="body2">
          © 2024 Jeetabet | All Rights Reserved.
        </Typography>
        <Stack direction="row" spacing={2}>
          <Link href="#" color="inherit" underline="hover">Terms of Use</Link>
          <Link href="#" color="inherit" underline="hover">Privacy Policy</Link>
          <Link href="#" color="inherit" underline="hover">Contact Us</Link>
        </Stack>
      </Stack>
    </Box>
  );
}