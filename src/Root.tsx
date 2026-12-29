import {MyComposition} from "./Composition";
import {TickleComposition} from "./Tickle";
import {Avatars} from "./Avatar";
import {DecoyComposition} from "./Decoy";

export const RemotionRoot: React.FC = () => (
  <>
    <MyComposition />
    <TickleComposition />
    <DecoyComposition />
    <Avatars />
  </>
);
