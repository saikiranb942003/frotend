import React from 'react';
import { Typography, Box, Button } from '@mui/material';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onReset) this.props.onReset();
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box textAlign="center" mt={8}>
          <Typography variant="h4" color="error">Something went wrong!</Typography>
          <Typography variant="body1" mt={2}>{this.state.error?.toString()}</Typography>
          <Button sx={{ mt: 4 }} onClick={this.handleReset} variant="contained">
            Try Again
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
