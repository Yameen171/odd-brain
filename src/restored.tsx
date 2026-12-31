// Videos 099, 111 and 148: their drawing files were saved over by newer videos with the same names (191, 192, 187),
// so the originals live in *Old.tsx and render from here: npx remotion render src/restored.tsx VoiceOld out.mp4
import {registerRoot} from "remotion";
import {VoiceOldComposition} from "./VoiceOld";
import {FourthOldComposition} from "./FourthOld";
import {TennerOldComposition} from "./TennerOld";

registerRoot(() => <><VoiceOldComposition /><FourthOldComposition /><TennerOldComposition /></>);
