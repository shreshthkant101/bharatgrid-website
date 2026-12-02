import { Layout } from "../components/Layout";
import { PageIntro } from "../components/ui";
import { academy } from "./config";

export default function Academy() {
  return (
    <Layout page="academy">
      <PageIntro
        crumb={academy.name}
        label={academy.name}
        title={
          <>
            New cohorts <em className="text-brand">coming soon.</em>
          </>
        }
        lede={null}
      />
    </Layout>
  );
}
