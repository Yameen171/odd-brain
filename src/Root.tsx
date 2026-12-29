import {MyComposition} from "./Composition";
import {TickleComposition} from "./Tickle";
import {Avatars} from "./Avatar";
import {DecoyComposition} from "./Decoy";
import {StainComposition} from "./Stain";
import {WordsComposition} from "./Words";
import {BoubaComposition} from "./Bouba";
import {EarwormComposition} from "./Earworm";

export const RemotionRoot: React.FC = () => (
  <>
    <MyComposition />
    <TickleComposition />
    <DecoyComposition />
    <StainComposition />
    <WordsComposition />
    <BoubaComposition />
    <EarwormComposition />
    <Avatars />
  </>
);
