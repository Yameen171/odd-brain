import {Composition, Still} from "remotion";
import {FPS} from "../kit";
import {C0, C1, C2, C3} from "./A";
import {C4, C5, C6, C7, C8} from "./B";
import {C9, C10, C11, C12} from "./C";
import {LbridgeThumb} from "./Thumb";
import c0 from "./c0.json"; import c1 from "./c1.json"; import c2 from "./c2.json"; import c3 from "./c3.json"; import c4 from "./c4.json"; import c5 from "./c5.json"; import c6 from "./c6.json"; import c7 from "./c7.json"; import c8 from "./c8.json"; import c9 from "./c9.json"; import c10 from "./c10.json"; import c11 from "./c11.json"; import c12 from "./c12.json";
const ALL = [[C0, c0], [C1, c1], [C2, c2], [C3, c3], [C4, c4], [C5, c5], [C6, c6], [C7, c7], [C8, c8], [C9, c9], [C10, c10], [C11, c11], [C12, c12]] as const;
// Story 04, one composition per chapter; tools/story.sh renders and joins them
export const LbridgeCompositions: React.FC = () => <>{ALL.map(([C, v], i) => <Composition key={i} id={`Lbridge${i}`} component={C} durationInFrames={Math.floor(v.total * FPS)} fps={FPS} width={1920} height={1080} />)}<Still id="LbridgeThumb" component={LbridgeThumb} width={1920} height={1080} /></>;
