import { Page, List } from "@/components/profile";

import { pageMetadata } from "@/lib/seo";

const path = "/about";
export const metadata = pageMetadata(path);

export default function Profile() {
  return (
    <Page
      label="Our story"
      title="About ILEYS"
      intro="We founded ILEYS in Somalia in 2015 to bring the day-to-day realities of communities into policy and programme decisions."
      path={path}
      next={["Regional footprint", "/regions"]}
    >
      <section>
        <h2>Background of the firm</h2>
        <p>
          ILEYS Research, Training and Consulting Company works with
          governments, UN agencies, international NGOs, donors and private
          institutions. We bring together senior technical advisers and local
          researchers who speak the languages of the communities they work with
          and understand local relationships.
        </p>
        <p>
          Our teams conduct monitoring visits in remote districts, train
          humanitarian staff in results-based management and advise ministries
          on institutional reform. We work with partners to develop tools they
          can keep using after an assignment ends.
        </p>
      </section>
      <List
        title="Our purpose"
        items={[
          [
            "Mission",
            "To deliver practical, evidence-based research, customized training, and strategic advisory services that strengthen organizations and institutions and improve lives across the public, private, and non-profit sectors.",
          ],
          [
            "Vision",
            "To be the leading Horn of Africa consulting firm recognized for driving measurable quality, accountability, and productivity through people and local knowledge.",
          ],
        ]}
      />
      <List
        title="Our principles"
        items={[
          [
            "Simplifying complex systems",
            "We study how climate shocks, market access and governance affect household resilience so decision-makers can weigh their options.",
          ],
          [
            "Partnerships built on integrity",
            "We protect confidentiality and report what the evidence shows, even when findings are uncomfortable.",
          ],
          [
            "Turning insights into action",
            "We translate survey data and field observations into concise briefs and practical recommendations.",
          ],
          [
            "Celebrating impactful outcomes",
            "We measure progress through stronger institutions, fairer services and communities better equipped to withstand shocks.",
          ],
          [
            "Political impartiality",
            "We work independently with public institutions, elders, civil society and donors. Evidence guides our recommendations.",
          ],
          [
            "Practical design thinking",
            "We listen to end users, test assumptions early and adapt tools to local needs.",
          ],
        ]}
      />
      <a className="row" href="/governance">
        Our governance structure ↗
      </a>
    </Page>
  );
}
