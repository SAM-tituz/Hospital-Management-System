export type IconProps = React.HTMLAttributes<SVGElement>;
import { RotatingLines, type RotatingLinesProps } from "./loaders/rotating-lines";
import { Spinner, type SpinnerProps } from "./loaders/spinner";
import { WavyBubbles, type WavyBubblesProps } from "./loaders/wavy-bubbles";

export const Icons = {
  spinner: (props: SpinnerProps) => <Spinner {...props} />,
  rotatingLines: (props: RotatingLinesProps) => <RotatingLines {...props} />,
  wavyBubbles: (props: WavyBubblesProps) => <WavyBubbles {...props} />,
};
