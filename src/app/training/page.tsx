import { Page, List, Figure } from "@/components/profile";

import { pageMetadata } from "@/lib/seo";

const path = "/training";
export const metadata = pageMetadata(path);

export default function Profile() {
  return (
    <Page
      label="Capacity building"
      title="Practical training"
      intro="Our researchers and project managers teach monitoring, evaluation, accountability and learning (MEAL), data analysis and leadership for humanitarian and development teams."
      path={path}
    >
      <Figure
        name="training-pillars"
        alt="Five ILEYS training pillars covering organizational effectiveness, project management and MEAL, leadership, research skills and data reporting"
      />
      <List
        title="Training programmes"
        items={[
          [
            "Organizational effectiveness",
            "Strategic planning and management, lobbying, advocacy and networking, change management, human resources, fundraising and team building.",
          ],
          [
            "Project management & MEAL",
            "Project cycle management, needs assessment, participatory monitoring and evaluation, accountability and learning, results-based management, rights-based development, donor proposals and reporting, finance for non-financial managers, disaster preparedness, gender equity and peacebuilding.",
          ],
          [
            "Leadership & personal development",
            "Governance, supervision, training of trainers and facilitators, communication, presentation and writing skills, recruitment, interviewing and stress management.",
          ],
          [
            "Research skills",
            "Academic, corporate and applied research methods, participatory research, research ethics, focus group facilitation and key informant interviews.",
          ],
          [
            "Data analysis, management & reporting",
            "Build XLSForms, collect data in KoboToolbox, ODK, CommCare or SurveyCTO and track projects in Google Sheets. Clean, model and visualize data in R, Python, Stata, Excel and Power BI. Develop codebooks in NVivo and ATLAS.ti and write donor reports, executive summaries and policy briefs.",
          ],
        ]}
      />
      <List
        title="Why choose ILEYS for training"
        items={[
          [
            "Field practitioners",
            "Facilitators bring cases from independent monitoring, evaluation and public sector reform.",
          ],
          [
            "Hands-on workshops",
            "Participants use real datasets, live forms and dashboards and leave with working templates.",
          ],
          [
            "Multilingual delivery",
            "We teach in English, Somali and Kiswahili and adapt materials to community dynamics and USAID, FCDO, EU and UN requirements.",
          ],
          [
            "Follow-up support",
            "Coaching, mentorship and operating procedures help teams apply their new skills.",
          ],
        ]}
      />
    </Page>
  );
}
