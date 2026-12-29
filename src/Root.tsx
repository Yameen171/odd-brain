import {MyComposition} from "./Composition";
import {TickleComposition} from "./Tickle";
import {Avatars} from "./Avatar";
import {DecoyComposition} from "./Decoy";
import {StainComposition} from "./Stain";

export const RemotionRoot: React.FC = () => (
  <>
    <MyComposition />
    <TickleComposition />
    <DecoyComposition />
    <StainComposition />
    <Avatars />
  </>
);
