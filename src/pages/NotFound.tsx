import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";

const NotFound = () => (
  <PageLayout title={["Page not found"]} engraving="rosette" intro="This page doesn't exist, or it has moved.">
    <div className="shell py-16">
      <Link to="/" className="btn btn-gold">
        Go to the home page
      </Link>
    </div>
  </PageLayout>
);

export default NotFound;
