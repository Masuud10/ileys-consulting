import { Page, List, Figure } from "@/components/profile";

import { pageMetadata } from "@/lib/seo";

const path = "/approach";
export const metadata = pageMetadata(path);

export default function Profile() {
  return (
    <Page
      label="How we work"
      title="Our research approach"
      intro="We design tools with our partners, train local field teams and check our findings with the communities affected."
      path={path}
      next={["Sample reports", "/work"]}
    >
      <Figure
        name="delivery-cycle"
        alt="ILEYS 7-Step Delivery Cycle from inception to actionable reporting and learning, centred on co-creation and local impact"
      />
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
        <h2>What Makes ILEYS Different</h2>
        <ul className="differences">
          <li>
            <p>
              <strong>
                Deep Horn of Africa Roots &amp; Rapid Mobilization:
              </strong>{" "}
              With over 1 0 years of combined experience and locally embedded
              networks across Somalia, Kenya, Ethiopia, South Sudan, and
              Djibouti, we can quickly activate trained supervisors, qualitative
              researchers, and enumerators who know the terrain and languages
              firsthand.
            </p>
          </li>
          <li>
            <p>
              <strong>Proven Ability in Hard-to-Reach Contexts:</strong> Our
              teams operate safely and effectively in fragile, drought-affected,
              and security-constrained areas where remote firms struggle to
              maintain consistent access or data quality.
            </p>
          </li>
          <li>
            <p>
              <strong>Strong Duty of Care &amp; Quality Assurance:</strong>{" "}
              Every field deployment follows clear risk-management
              protocols—covering stakeholder engagement, real-time
              tracking/check-ins, first-aid readiness, informed consent, and
              respondent data protection. Back-end data checks use GPS-enabled
              KoBoCollect/ODK tools and daily supervisor debriefs to catch
              errors before leaving the field.
            </p>
          </li>
          <li>
            <p>
              <strong>
                Dual Strength in Evidence &amp; Capacity Building:
              </strong>{" "}
              Unlike pure data-collection vendors, we leave institutions
              stronger than we found them—pairing rigorous research with
              customized training and practical advisory support.
            </p>
          </li>
        </ul>
      </section>
      <Figure
        name="merl-methodology"
        alt="ILEYS research and MERL methodology pillars with 100% logic audits, 20% accompanied fieldwork, 100% digital verification and 30% field back-checks"
      />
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
