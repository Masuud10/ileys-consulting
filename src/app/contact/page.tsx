import { Page } from "@/components/profile";
import { Enquiry } from "@/components/enquiry";
import { pageMetadata } from "@/lib/seo";

const path = "/contact";
export const metadata = pageMetadata(path);
export default function Contact() {
  return (
    <Page
      label="Get in touch"
      title="Contact ILEYS"
      intro="Tell us where you work, the question you need to answer and when you need the results."
      path={path}
      next={["Our services", "/services"]}
    >
      <section className="split">
        <div>
          <h2>Our offices</h2>
          <h3>Mogadishu · Headquarters</h3>
          <p>
            Airport Road, Wadajir District, Mogadishu, Somalia
            <br />
            <a href="tel:+252615575496">+252 615 575 496</a>
          </p>
          <h3>Nairobi</h3>
          <p>
            Kolaba Enterprises Ltd, Off Enterprise Road, Nairobi, Kenya
            <br />
            <a href="tel:+254716211499">+254 716 211 499</a>
          </p>
          <h3>General enquiries</h3>
          <p>
            Abdiaziz M. Adan, General Manager & Lead Consultant
            <br />
            <a href="mailto:ileys.rtcc@gmail.com">ileys.rtcc@gmail.com</a>
          </p>
        </div>
        <Enquiry />
      </section>
    </Page>
  );
}
