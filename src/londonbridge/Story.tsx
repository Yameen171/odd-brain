import {Composition} from "remotion";
import {FPS} from "../kit";
import {C0, C1, C2, C3} from "./A";
import c0 from "./c0.json"; import c1 from "./c1.json"; import c2 from "./c2.json"; import c3 from "./c3.json";
const ALL = [[C0, c0], [C1, c1], [C2, c2], [C3, c3]] as const;
// Story 04, one composition per chapter; tools/story.sh renders and joins them
export const LbridgeCompositions: React.FC = () => <>{ALL.map(([C, v], i) => <Composition key={i} id={`Lbridge${i}`} component={C} durationInFrames={Math.floor(v.total * FPS)} fps={FPS} width={1920} height={1080} />)}</>;
