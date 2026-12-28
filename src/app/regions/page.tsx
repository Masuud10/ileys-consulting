import { Page, List, Figure } from "@/components/profile";

import { pageMetadata } from "@/lib/seo";

const path = "/regions";
export const metadata = pageMetadata(path);

export default function Profile() {
  return (
    <Page
      label="Where we work"
      title="Regional footprint"
      intro="Our Mogadishu headquarters coordinates research and training in Somalia, Kenya, Ethiopia, South Sudan and Djibouti."
      path={path}
      next={["Our approach", "/approach"]}
    >
      <Figure
        name="region"
        alt="Regional map showing Mogadishu, Nairobi, Addis Ababa, Juba and Djibouti City"
      />
      <List
        title="Cross-border programmes"
        items={[
          [
            "Mandera cluster",
            "In Somalia, Kenya and Ethiopia, we follow the movement of people, livestock and goods to understand how drought and displacement affect livelihoods.",
          ],
          [
            "Moyale cluster",
            "Our teams in Kenya and Ethiopia study how pastoralist communities respond to changing access to markets, water and grazing land.",
          ],
          [
            "Wider regional network",
            "Our network extends to South Sudan and Djibouti. Country teams coordinate fieldwork in urban centres, remote districts and displacement-affected communities.",
          ],
        ]}
      />
    </Page>
  );
}
