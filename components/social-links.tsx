import { site } from "@/data/site";
import type { SocialLink } from "@/data/types";
import { socialIcon } from "./icons";

export function SocialLinks({
  links = [...site.links],
  className,
}: {
  links?: SocialLink[];
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-4 gap-y-5 ${className ?? ""}`}>
      {links.map((link, index) => {
        const Icon = socialIcon(link.icon);
        const isExternal = !link.href.startsWith("mailto:");
        return (
          <li key={link.label}>
            <a
              href={link.href}
              {...(isExternal
                ? { target: "_blank", rel: "noreferrer noopener" }
                : {})}
              className="tape-btn"
              data-tilt={String((index % 3) + 1)}
            >
              <Icon className="icon size-4" />
              {link.label}
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
