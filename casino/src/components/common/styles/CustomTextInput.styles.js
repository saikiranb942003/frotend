import { styled } from '@mui/material/styles';
import TextField from '@mui/material/TextField';

export const StyledTextField = styled(TextField)(({ theme }) => ({ 

  borderRadius: '20px',
  background: '#1F2330',
  border: '1px solid #333744',
  opacity: 1,

  '& .MuiInputBase-root': { 
    borderRadius: '20px',
    background: '#1F2330',
    color: '#fff',
    padding: 0,
  },

  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: '#333744',
  },

  '& .MuiInputBase-input': {
    padding: '8px 12px',
  },
}));
