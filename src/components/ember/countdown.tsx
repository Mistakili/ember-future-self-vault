type CountdownProps = {
  label: string;
};

export function Countdown({ label }: CountdownProps) {
  return <p className="text-sm text-muted-foreground">{label}</p>;
}
