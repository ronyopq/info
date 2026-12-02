/**
 * Ultra-subtle, non-intrusive ambient gallery light wash.
 * Never follows the mouse cursor and never overlaps or disturbs reading.
 */
export default function AmbientBackdrop() {
  return (
    <div aria-hidden className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="ambient-wash absolute -inset-16" />
    </div>
  );
}
