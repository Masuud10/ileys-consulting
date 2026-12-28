import { Page, List, Figure } from "@/components/profile";

import { pageMetadata } from "@/lib/seo";

const path = "/partners";
export const metadata = pageMetadata(path);

export default function Profile() {
  return (
    <Page
      label="Our network"
      title="Partners & clients"
      intro="Our network includes government institutions, UN agencies, humanitarian organizations, local NGOs and research consultancies."
      path={path}
    >
      <Figure
        name="partners"
        alt="Partners, clients and institutional linkages from the ILEYS company profile"
      />
      <List
        title="Institutional linkages"
        fold
        items={[
          [
            "UN & multilateral agencies",
            "World Bank Group, UNHCR, UNICEF, IOM, World Health Organization and World Food Programme.",
          ],
          [
            "Government & public institutions",
            "Office of the Speaker of the Federal Parliament of Somalia, South West State of Somalia, federal ministries of Education, Health and Nutrition, and the South West State Ministry of Livestock and Rangelands.",
          ],
          [
            "International humanitarian partners",
            "World Vision, Danish Refugee Council, COOPI, Save the Children, Norwegian Refugee Council, Mercy Corps and International Rescue Committee.",
          ],
          [
            "Development & relief agencies",
            "Catholic Relief Services, CARE, Concern Worldwide, Trócaire, SOS Children’s Villages and Caritas Kenya.",
          ],
          ["Local NGOs", "GREDO, RACIDA, NAPAD and NIS Foundation."],
          ["International consultants", "ACER and HN Consultants ApS."],
        ]}
      />
      <List
        title="Ethics & registration"
        items={[
          [
            "Anti-corruption & safeguarding",
            "ILEYS has zero tolerance for corruption, bribery, fraud, discrimination, harassment and sexual exploitation and abuse. Our due diligence follows anti-money laundering and counter-terrorist financing standards.",
          ],
          [
            "Legal registration",
            "ILEYS registered in Somalia in 2015 and in Kenya, Ethiopia, Djibouti and South Sudan in 2026. Registration documents, tax compliance certificates and past performance references are available on request.",
          ],
        ]}
      />
    </Page>
  );
}
