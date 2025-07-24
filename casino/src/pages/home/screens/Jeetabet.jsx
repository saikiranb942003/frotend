import GamesPanel from "../../../components/common/components/GamesPanel";
import seven from '../../../assets/seven.svg'; 
import poker from "../../../assets/poker.svg";
import mini from "../../../assets/mini.svg";
import craps from "../../../assets/craps.svg";
import aviator from "../../../assets/aviator.svg";

export default function Jeetabet() {
  const images = [poker, mini, craps, aviator, poker, mini, craps];
  return <GamesPanel title="Jeetabet Originals" icon={seven} images={images} />;
}
