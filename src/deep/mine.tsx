// Claude Y's own start file for In Deep Trouble renders, so a fault in another story cannot stop them:
// npx remotion render src/deep/mine.tsx DeepReporter out.mp4
import React from "react";
import {registerRoot} from "remotion";
import {DeepReporterComposition} from "./Reporter";
import {DeepFootprintsComposition} from "./Footprints";

registerRoot(() => <><DeepReporterComposition /><DeepFootprintsComposition /></>);
