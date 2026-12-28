import { Page, List, Figure } from "@/components/profile";

export const metadata = { title: "Governance" };

export default function Profile() {
  return (
    <Page
      label="About ILEYS"
      title="Governance"
      intro="Our management structure connects executive oversight, independent quality assurance and country-level field coordination."
      photo="workshop"
      next={["Partners & clients", "/partners"]}
    >
      <Figure
        name="governance"
        alt="ILEYS organizational chart showing research, operations and training reporting to the General Manager"
      />
      <List
        title="Roles & responsibilities"
        fold
        items={[
          [
            "General Manager & Lead Consultant",
            "Leads strategy, client relationships and institutional partnerships and approves final deliverables.",
          ],
          [
            "Research Director",
            "Reports to the General Manager. Leads research, MERL, monitoring, proposals, methodology and technical review.",
          ],
          [
            "Quality Assurance & MERL Manager",
            "Reports to the Research Director. Oversees sampling, digitization, enumerator training, audits, analysis and report verification.",
          ],
          [
            "Quantitative & qualitative analysts",
            "Report to the QA & MERL Manager. Quantitative analysts clean, weight, model and map data. Qualitative analysts oversee transcription, thematic coding and triangulation of interviews, focus groups and case studies.",
          ],
          [
            "Operations, Finance & Administration Manager",
            "Reports to the General Manager. Oversees procurement, hardware, finance, HR, contracts, security and duty of care.",
          ],
          [
            "Training & Capacity Building Lead",
            "Reports to the General Manager. Designs curricula, courses, workshops and institutional support.",
          ],
          [
            "Country team leaders & associates",
            "Coordinate with operations and QA managers to supervise local researchers and field teams in five countries.",
          ],
          [
            "Field supervisors & enumerators",
            "Report to country team leaders. Conduct household surveys, interviews, focus groups, GPS verification, audio documentation, daily field logs and community outreach.",
          ],
        ]}
      />
    </Page>
  );
}
