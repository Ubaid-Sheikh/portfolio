/** The pointer shape, used for the visitor's cursor and for mine. */
const Arrow = ({ className }: { className?: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path d="M3 2.500 20.500 10 12.700 12.700 9.700 20.500Z" fill="currentColor" className="stroke-paper" strokeWidth="1.600" strokeLinejoin="round" />
  </svg>
);

export default Arrow;
