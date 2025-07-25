import Podium from '../../../assets/Podium.svg';
import juicyFruits from '../../../assets/juicyFruits.svg';
import wild from '../../../assets/wild.svg';
import fiesta from '../../../assets/fiesta.svg';
import gravity from '../../../assets/gravity.svg';
import gold from '../../../assets/gold.svg';
import gems from '../../../assets/gems.svg';
import gates from '../../../assets/gates.svg';
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import {
    HeaderContainer,
    TitleBox,
    TitleText,

    HeaderRightBox,
    ViewAllButton,
    ArrowsContainer,
    StyledIconButton,
    UsersListContainer,
    UserCard,
    UserName,
    UserAmount
} from '../styles/LiveWins.styles';

const users = [
    { name: 'user1', amount: '$120.50', image: juicyFruits },
    { name: 'user2', amount: '$250.00', image: wild },
    { name: 'user3', amount: '$85.20', image: fiesta },
    { name: 'user4', amount: '$400.75', image: gravity },
    { name: 'user5', amount: '$95.60', image: gold },
    { name: 'user6', amount: '$180.30', image: gems },
    { name: 'user7', amount: '$210.00', image: gates },
    { name: 'user8', amount: '$70.40', image: juicyFruits },
    { name: 'user2', amount: '$250.00', image: wild },
    { name: 'user3', amount: '$85.20', image: fiesta },
    { name: 'user4', amount: '$400.75', image: gravity },
];

export default function Livewins() {

    return (
        <>
            <HeaderContainer>
                <TitleBox>
                    <img src={Podium} alt='podium' height={20} width={20} />
                    <TitleText>Live Wins</TitleText>
                </TitleBox>

                <HeaderRightBox>
                    <ViewAllButton>View All</ViewAllButton>

                    <ArrowsContainer>
                        <StyledIconButton size="small" disabled>
                            <ArrowBackIosNewIcon fontSize="inherit" />
                        </StyledIconButton>

                        <StyledIconButton size="small">
                            <ArrowForwardIosIcon fontSize="inherit" />

                        </StyledIconButton>
                    </ArrowsContainer>
                </HeaderRightBox>
            </HeaderContainer>

            <UsersListContainer>

                {
                    users.map((user, index) => (
                        <UserCard key={index}>
                            <img src={user.image} alt={user.name} width={90} height={90} style={{ borderRadius: 8 }} />
                            <UserName>{user.name}</UserName>
                            <UserAmount>{user.amount}</UserAmount>
                        </UserCard>
                    ))
                }
            </UsersListContainer>
        </>
    );
}
