import { Link } from "react-router-dom";

/** Tag in the top right corner of every page. */
const OpenToWork = () => (
  <Link
    to="/contact"
    data-cursor="Write to me"
    className="absolute right-[var(--gutter)] top-4 z-30 inline-flex min-h-[44px] items-center rounded-[14px_4px_14px_14px] bg-teal px-5 font-semibold text-white transition-colors duration-200 hover:bg-navy focus-visible:rounded-[14px_4px_14px_14px] lg:right-[2.5%]"
  >
    Open to Work
  </Link>
);

export default OpenToWork;
