import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";

const NotFound = () => (
  <PageLayout wide="Not found" narrow="nothing lives here" intro="This page doesn't exist, or it has moved.">
    <div className="shell pb-[var(--section)]">
      <Link to="/" className="btn btn-signal">
        Go to the home page
      </Link>
    </div>
  </PageLayout>
);

export default NotFound;
