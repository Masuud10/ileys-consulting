import { Page, List, Figure } from "@/components/profile";

import { pageMetadata } from "@/lib/seo";

const path = "/services";
export const metadata = pageMetadata(path);

export default function Profile() {
  return (
    <Page
      label="What we do"
      title="Our services"
      intro="We conduct research, monitor aid delivery and advise public institutions and development partners across the Horn of Africa."
      path={path}
      next={["Explore training", "/training"]}
    >
      <Figure
        name="institutional-guarantee"
        alt="ILEYS institutional guarantee of rigorous research, tailored training and adaptive consulting"
      />
      <List
        title="Three connected service lines"
        items={[
          [
            "Research, measurement, learning & evaluation",
            "We design baseline, midline, endline and impact evaluations. We use outcome harvesting, feasibility studies and political economy analysis to understand what changed, why it happened and what to do next.",
            "research",
          ],
          [
            "Third-party monitoring (TPM) & verification",
            "Independent teams visit sites, verify beneficiary reach, assess fiduciary risks and conduct post-distribution monitoring. In emergencies, remote monitoring helps programme teams identify delivery gaps and act quickly.",
            "monitoring",
          ],
          [
            "Strategic consulting & customized training",
            "We help institutions assess governance, formulate public policy, develop strategic plans and write operating procedures and manuals. Practitioners tailor short courses to the skills each team needs.",
            "consulting",
          ],
        ]}
      />
    </Page>
  );
}
