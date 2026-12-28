import { Page, List } from "@/components/profile";

import { pageMetadata } from "@/lib/seo";

const path = "/work";
export const metadata = pageMetadata(path);

export default function Profile() {
  return (
    <Page
      label="Selected work"
      title="Sample reports"
      intro="These examples illustrate the kinds of assignments and deliverables our teams can prepare. Contact us to request relevant references."
      path={path}
      next={["Partners & clients", "/partners"]}
    >
      <List
        title="Illustrative assignments"
        items={[
          [
            "Independent monitoring report",
            "Verification of project sites and aid distribution for a multi-sector humanitarian programme in Somalia.",
          ],
          [
            "Baseline and endline evaluation",
            "Comparison of household resilience and cash assistance outcomes in Somalia and Kenya.",
          ],
          [
            "KAP survey and gender assessment",
            "Analysis of knowledge, attitudes and practices alongside a review of gender inclusion in programme delivery.",
          ],
          [
            "Training report",
            "Documentation of a tailored course in project cycle management, monitoring, evaluation, accountability, learning and results-based management.",
          ],
        ]}
      />
    </Page>
  );
}
