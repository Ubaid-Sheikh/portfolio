import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";

const code = `const page = await findPage("this address");

// Nothing came back
throw new Error("Page not found");`;

const NotFound = () => (
  <PageLayout title={["Page not found"]} file="not-found.ts"
    code={code} intro="This page doesn't exist, or it has moved.">
    <div className="shell py-16">
      <Link to="/" className="btn btn-gold">
        Go to the home page
      </Link>
    </div>
  </PageLayout>
);

export default NotFound;
