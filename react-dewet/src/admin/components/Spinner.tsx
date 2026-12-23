type SpinnerProps = {
  size?: number;
};

/** Small inline loading spinner for admin buttons and dropzones. */
export default function Spinner({ size = 14 }: SpinnerProps) {
  return <span className="ap-spinner" style={{ width: size, height: size }} />;
}
