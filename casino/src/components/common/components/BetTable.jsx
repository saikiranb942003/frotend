import { Table, TableBody, TableHead, TableRow,  } from "@mui/material";
import { BetsTableContainer, BodyTableCell, HeaderTableCell, TableCellContainer, TableCellText, } from "../styles/BetsTable.styles";
import johndow from '../../../assets/johndow.svg'; 
import coin from '../../../assets/coin.svg';
import buzzing from '../../../assets/buzzing.svg';





const rows = [
  { game: 'Lightning R...', username: 'PartialFX', time: '1:13AM', bet: '1316.314998', multiplier: '0.57x', payout: '-565.56499943', iconColor: '#FFD700' },
  { game: 'Lightning R...', username: 'CasinoWolf', time: '1:13AM', bet: '1316.314998', multiplier: '0.57x', payout: '-565.56499943', iconColor: '#C0C0C0' },
  { game: 'Lightning R...', username: 'JohnDow', time: '1:13AM', bet: '1316.314998', multiplier: '0.57x', payout: '-565.56499943', iconColor: '#CD7F32' },
  { game: 'Lightning R...', username: 'CasinoWolf', time: '1:13AM', bet: '1316.314998', multiplier: '0.57x', payout: '-565.56499943', iconColor: '#C0C0C0' },
  { game: 'Lightning R...', username: 'JohnDow', time: '1:13AM', bet: '1316.314998', multiplier: '0.57x', payout: '-565.56499943', iconColor: '#CD7F32' },
  { game: 'Lightning R...', username: 'CasinoWolf', time: '1:13AM', bet: '1316.314998', multiplier: '0.57x', payout: '-565.56499943', iconColor: '#C0C0C0' },
];


export default function BetsTable() {

  return (
    <BetsTableContainer>
      <Table>
        <TableHead>
          <TableRow sx={{ '& td, & th': { borderBottom: 'none' } }}>
            <HeaderTableCell>Game</HeaderTableCell>
            <HeaderTableCell>Username</HeaderTableCell>
            <HeaderTableCell>Time</HeaderTableCell>
            <HeaderTableCell>Bet Amount</HeaderTableCell>
            <HeaderTableCell>Multiplier</HeaderTableCell>
            <HeaderTableCell>Payout</HeaderTableCell>

          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, i) => (
            <TableRow key={i} sx={{ '& td, & th': { borderBottom: 'none', backgroundColor: i % 2 === 0 ? 'var(--Mono-Primary-95, #1F2330)' : 'transparent' } }}>
              <BodyTableCell>
                <TableCellContainer>
                  <img src={buzzing} alt="game" style={{ paddingRight: '8px' }} />
                  <TableCellText >{row.game}</TableCellText>
                </TableCellContainer>
              </BodyTableCell>
              <BodyTableCell>
                <TableCellContainer>
                  <img src={johndow} alt="user" style={{ paddingRight: '8px' }} />
                  <TableCellText >{row.username}</TableCellText>
                </TableCellContainer>
              </BodyTableCell>
              <BodyTableCell>{row.time}</BodyTableCell>
              <BodyTableCell>
                <TableCellContainer>
                  <TableCellText >{row.bet}</TableCellText>
                  <img src={coin} alt="coin" style={{ paddingLeft: '8px' }} />
                </TableCellContainer>
              </BodyTableCell>
              <BodyTableCell>{row.multiplier}</BodyTableCell>
              <BodyTableCell>
                <TableCellContainer>
                  {row.payout}
                  <img src={coin} alt="coin" style={{ paddingLeft: '8px' }} />
                </TableCellContainer>
              </BodyTableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </BetsTableContainer>
  )

}