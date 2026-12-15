import { site } from "@/data/site";
import { MailIcon } from "./icons";
import { SocialLinks } from "./social-links";
import { Section } from "./section";

const emailLink = site.links.find((link) => link.icon === "mail");

export function Contact() {
  return (
    <Section id="contact" eyebrow="// contact" title="Get in touch">
      <div className="max-w-2xl">
        <p className="text-pretty text-lg leading-relaxed text-muted">
          {site.closing}
        </p>

        {emailLink ? (
          <a
            href={emailLink.href}
            className="tape-btn mt-10 inline-flex"
            data-tilt="2"
          >
            <MailIcon className="icon size-4" />
            {emailLink.href.replace("mailto:", "")}
          </a>
        ) : null}

        <SocialLinks className="mt-10" />
      </div>
    </Section>
  );
}
