import { Page, List } from "@/components/profile";

export const metadata = { title: "Our approach" };

export default function Profile() {
  return (
    <Page
      label="How we work"
      title="Our approach"
      intro="We design tools with our partners, train local field teams and check our findings with the communities affected."
      photo="field"
      next={["Sample reports", "/work"]}
    >
      <List
        title="Seven steps to delivery"
        items={[
          [
            "Inception",
            "Agree on the questions, scope and theory of change. Review existing literature and project records.",
          ],
          [
            "Contextual analysis & design",
            "Define the sampling frame, map indicators and assess local risks.",
          ],
          [
            "Tool digitization & piloting",
            "Program mobile forms in KoboToolbox, test skip logic and refine questions through a pilot.",
          ],
          [
            "Local field team mobilization",
            "Recruit local enumerators and train them over several days in interviewing, consent and field protocols.",
          ],
          [
            "Supervised fieldwork & quality assurance",
            "Sync interviews, check GPS data, audit audio samples and conduct follow-up checks.",
          ],
          [
            "Analysis & validation",
            "Combine statistical models and qualitative coding, then validate findings with communities.",
          ],
          [
            "Reporting & learning",
            "Share an evidence-based report, executive brief and dashboard. Discuss how findings should inform programme changes.",
          ],
        ]}
      />
      <section>
        <h2>What makes ILEYS different</h2>
        <p>
          Local supervisors, researchers and enumerators can mobilize quickly in
          fragile, drought-affected and hard-to-reach districts. Teams plan
          stakeholder engagement, check-ins and first aid before deployment.
          They obtain informed consent, protect respondent data and review
          errors in daily debriefs.
        </p>
        <p>
          Our quality controls include logic audits and digital verification of
          all records, accompanied fieldwork for 20% of visits and field
          back-checks for 30%. We pair findings with coaching and advisory
          support.
        </p>
      </section>
      <List
        title="Research & MERL methodology"
        items={[
          [
            "Desk & secondary research",
            "We review literature, audit policies and budgets, map institutions and analyse existing datasets before fieldwork.",
          ],
          [
            "Quantitative research",
            "We combine face-to-face digital surveys, phone interviews, online and SMS polls and GPS mapping. Analysts use QGIS, Stata, R, SPSS and Power BI.",
          ],
          [
            "Qualitative & participatory research",
            "Focus groups, key informant interviews, small groups, observation and outcome harvesting help explain results. Analysts code findings in NVivo, ATLAS.ti and Dedoose.",
          ],
          [
            "Integrated monitoring, evaluation, research & learning",
            "We combine third-party monitoring and post-distribution checks with financial compliance reviews, political economy analysis and conflict assessments.",
          ],
        ]}
      />
      <p>
        We design every study with partners, accounting for local context,
        gender, ethical responsibilities and the complexity of the systems we
        study.
      </p>
    </Page>
  );
}
