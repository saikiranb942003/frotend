import GamesPanel from "../../../components/common/components/GamesPanel";
import tablegames from "../../../assets/tablegames.svg";
import crazy from "../../../assets/crazy.svg";
import funky from "../../../assets/funky.svg";
import power from "../../../assets/power.svg";
import deal from "../../../assets/deal.svg";
import mega from "../../../assets/mega.svg";

export default function TableGames() {
  const images = [crazy, funky, power, deal, mega, funky, power];
  return <GamesPanel title="Table Games" icon={tablegames} images={images} />;
}
