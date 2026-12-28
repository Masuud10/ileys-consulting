import { Page, List, Figure } from "@/components/profile";

import { pageMetadata } from "@/lib/seo";

const path = "/thematic-areas";
export const metadata = pageMetadata(path);

export default function Profile() {
  return (
    <Page
      label="Areas of expertise"
      title="Thematic areas & sectors"
      intro="Four themes connect our work across 16 technical sectors, from food security to digital public infrastructure."
      path={path}
      next={["Our services", "/services"]}
    >
      <Figure
        name="thematic-sectors"
        alt="Four ILEYS thematic pillars and the 16 priority technical sectors listed below"
      />
      <List
        title="Thematic areas"
        items={[
          [
            "Social development",
            "We work with civil society and governments to protect marginalized groups, strengthen basic services and advance human rights and participation.",
          ],
          [
            "Economic development",
            "Labour market studies, household analysis and value chain assessments guide investments in entrepreneurship and resilient livelihoods.",
          ],
          [
            "Environment & climate change",
            "We connect stewardship of water, soil, biodiversity and rangelands with adaptation, disaster risk reduction and environmental assessment.",
          ],
          [
            "Digital transformation & innovation",
            "We develop mobile tools, field dashboards and digital public infrastructure to improve access to services.",
          ],
        ]}
      />
      <List
        title="Priority sectors"
        fold
        items={[
          [
            "Peace, security & stabilization",
            "Conflict analysis, community safety mapping, social cohesion and peacebuilding evaluations.",
          ],
          [
            "Agriculture, resilience & food security",
            "Smallholder livelihoods, rangelands, agroecology, food security strategies, markets and drought recovery.",
          ],
          [
            "Health",
            "Facility readiness, coverage, community health systems and maternal and child health.",
          ],
          [
            "Nutrition",
            "Maternal and child nutrition, KAP, SMART, SQUEAC and SLEAC surveys.",
          ],
          [
            "Water, sanitation & hygiene (WASH)",
            "Site mapping, water quality, sustainable service monitoring and ILC evaluation.",
          ],
          [
            "Humanitarian assistance",
            "Emergency needs assessments, cash transfers, post-distribution monitoring and crisis response evaluations.",
          ],
          [
            "Environment & climate change",
            "Impact assessments, disaster risk reduction, adaptation and resource management plans.",
          ],
          [
            "Economic growth & trade",
            "Value chains, household economy analysis, private sector diagnostics and cross-border trade.",
          ],
          [
            "Education & vocational training",
            "Accelerated education, national learning assessments, learning environments, TVET market mapping, youth employment and teacher capacity.",
          ],
          [
            "Public sector reform & governance",
            "Institutional capacity, policy, aid coordination, public finance and service delivery.",
          ],
          [
            "Gender equality, youth & social inclusion",
            "Gender-based violence prevention, mainstreaming assessments, youth participation and disability inclusion.",
          ],
          [
            "Migration, displacement & durable solutions",
            "Refugee and internally displaced population profiles, mobility, reintegration and host community cohesion.",
          ],
          [
            "Protection & child safeguarding",
            "Rapid child protection assessments, prevention of sexual exploitation and abuse (PSEA) audits, community monitoring and psychosocial support.",
          ],
          [
            "Social protection & safety nets",
            "Shock-responsive safety nets, cash-plus programmes, beneficiary verification and grievance mechanisms.",
          ],
          [
            "Energy, infrastructure & urban resilience",
            "Renewable and off-grid energy, municipal services, shelter monitoring, urban planning and displacement.",
          ],
          [
            "Digital systems, ICT4D & data governance",
            "Management information systems, dashboards, GIS and remote sensing, privacy audits and digital readiness.",
          ],
        ]}
      />
    </Page>
  );
}
