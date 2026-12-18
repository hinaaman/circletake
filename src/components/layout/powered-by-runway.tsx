/**
 * Required by Runway's API terms. Keep it separate from the CircleTake logo,
 * call the company "Runway" (never "RunwayML"), link to runway.com.
 */
export function PoweredByRunway({ className }: { className?: string }) {
  return (
    <a
      href="https://runway.com"
      target="_blank"
      rel="noopener noreferrer"
      className={`text-muted-foreground hover:text-foreground text-[13px] whitespace-nowrap underline-offset-4 hover:underline ${className ?? ""}`}
    >
      Powered by Runway
    </a>
  );
}
