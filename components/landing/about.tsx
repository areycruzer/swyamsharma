import { aboutItem, siteConfig } from "@/config/site";
import { AboutIllustration } from "./about-illustration";
import { AboutMascots } from "./about-mascots";

export const About = () => {
  return (
    <section className="no-js-visible border-t border-dashed pt-14">
      <div className="relative mb-3">
        <AboutMascots />
        <h2 className="section-heading px-[21px] py-px font-serif text-[25px] leading-8 font-medium italic">
          {siteConfig.about.title}
        </h2>
      </div>
      <p className="px-6 pb-2 text-base leading-8 text-muted-foreground">
        <span className="font-medium text-foreground">{aboutItem.lead}</span>{" "}
        <AboutIllustration kind={aboutItem.illustration} /> {aboutItem.body}
      </p>
    </section>
  );
};
