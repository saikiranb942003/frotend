import { Box } from "@mui/material";

export default function GameCards({data, index}) {
          return(
             <Box sx={{borderRadius: '12px', }}> 
                <img src={data} alt={`game-${index + 1}`} />
             </Box>
          )
}