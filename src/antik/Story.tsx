import {Composition} from "remotion";
import {FPS} from "../kit";
import {C0, C1, C2, C3, C4, C5} from "./A";
import {C6, C7, C8, C9, C10, C11} from "./B";
import {C12, C13, C14, C15, C16} from "./C";
import {AntikThumb} from "./Thumb";
import c0 from "./c0.json"; import c1 from "./c1.json"; import c2 from "./c2.json"; import c3 from "./c3.json"; import c4 from "./c4.json"; import c5 from "./c5.json"; import c6 from "./c6.json"; import c7 from "./c7.json"; import c8 from "./c8.json"; import c9 from "./c9.json"; import c10 from "./c10.json"; import c11 from "./c11.json"; import c12 from "./c12.json"; import c13 from "./c13.json"; import c14 from "./c14.json"; import c15 from "./c15.json"; import c16 from "./c16.json";
const ALL = [[C0, c0], [C1, c1], [C2, c2], [C3, c3], [C4, c4], [C5, c5], [C6, c6], [C7, c7], [C8, c8], [C9, c9], [C10, c10], [C11, c11], [C12, c12], [C13, c13], [C14, c14], [C15, c15], [C16, c16]] as const;
// Story 15, one composition per chapter; tools/story.sh renders and joins them
export const AntikCompositions: React.FC = () => <>{ALL.map(([C, v], i) => <Composition key={i} id={`Antik${i}`} component={C} durationInFrames={Math.floor(v.total * FPS)} fps={FPS} width={1920} height={1080} />)}<Composition id="AntikThumb" component={AntikThumb} durationInFrames={1} fps={FPS} width={1920} height={1080} /></>;
