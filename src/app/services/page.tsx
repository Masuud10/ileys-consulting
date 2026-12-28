import { Page, List } from "@/components/profile";

export const metadata = { title: "Our services" };

export default function Profile() {
  return (
    <Page
      label="What we do"
      title="Our services"
      intro="We help public institutions and development partners design programmes, verify delivery and learn from results."
      photo="field"
      next={["Explore training", "/training"]}
    >
      <List
        title="Three connected service lines"
        items={[
          [
            "Research, measurement, learning & evaluation",
            "We design baseline, midline, endline and impact evaluations. We use outcome harvesting, feasibility studies and political economy analysis to understand what changed, why it happened and what to do next.",
            "research",
          ],
          [
            "Third-party monitoring & verification",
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
      <List
        title="Specialist assessments"
        fold
        items={[
          [
            "Markets & livelihoods",
            "Labour and market assessments, value chains and the Household Economy Approach (HEA).",
          ],
          [
            "Health & nutrition",
            "Knowledge, attitudes and practices (KAP) surveys, SMART nutrition surveys and SQUEAC and SLEAC coverage assessments.",
          ],
          [
            "Education",
            "National learning assessments, early grade mathematics and reading assessments (EGMA and EGRA), ILET, ASER and Quality Learning Environment framework reviews.",
          ],
        ]}
      />
    </Page>
  );
}
