import GamesPanel from "../../../components/common/components/GamesPanel";
import livecasino from "../../../assets/livecasino.svg";
import poker from "../../../assets/poker.svg";
import mini from "../../../assets/mini.svg";
import craps from "../../../assets/craps.svg";
import aviator from "../../../assets/aviator.svg";

export default function LiveGames() {
  const images = [poker, mini, craps, aviator, poker, mini, craps];
  return <GamesPanel title="Live Games" icon={livecasino} images={images} />;
}
