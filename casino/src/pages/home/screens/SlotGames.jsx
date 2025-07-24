import GamesPanel from "../../../components/common/components/GamesPanel";
import seven from "../../../assets/seven.svg";
import gatesof from "../../../assets/gatesof.svg";
import sugar from "../../../assets/sugar.svg";
import cash from "../../../assets/cash.svg";
import hwild from "../../../assets/hwild.svg";

export default function SlotGames() {
  const images = [gatesof, sugar, cash, hwild, gatesof, sugar, cash];
  return <GamesPanel title="Slots" icon={seven} images={images} />;
}
