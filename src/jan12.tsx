// Claude Y's videos for 12 January. Add <Jan12Compositions /> to Root.tsx, or render from here: npx remotion render src/jan12.tsx Bottletop out.mp4
import {registerRoot} from "remotion";
import {BottletopComposition} from "./Bottletop";
import {WobblyComposition} from "./Wobbly";
import {NowhereComposition} from "./Nowhere";
import {FirstdigitComposition} from "./Firstdigit";
import {BosseyeComposition} from "./Bosseye";
import {JessopComposition} from "./Jessop";
import {HeadlessComposition} from "./Headless";
import {DarkgreyComposition} from "./Darkgrey";
import {ShortcutComposition} from "./Shortcut";

registerRoot(() => <><BottletopComposition /><WobblyComposition /><NowhereComposition /><FirstdigitComposition /><BosseyeComposition /><JessopComposition /><HeadlessComposition /><DarkgreyComposition /><ShortcutComposition /></>);
