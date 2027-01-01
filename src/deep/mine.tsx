// Claude Y's own start file for In Deep Trouble renders, so a fault in another story cannot stop them:
// npx remotion render src/deep/mine.tsx DeepReporter out.mp4
import {registerRoot} from "remotion";
import {DeepReporterComposition} from "./Reporter";
import {DeepFootprintsComposition} from "./Footprints";
import {DeepDateComposition} from "./Dating";
import {DeepStoneComposition} from "./Stone";

registerRoot(() => <><DeepReporterComposition /><DeepFootprintsComposition /><DeepDateComposition /><DeepStoneComposition /></>);
