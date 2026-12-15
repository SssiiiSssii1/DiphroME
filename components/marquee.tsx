import { Fragment } from "react";
import { site } from "@/data/site";

/**
 * His own focus tags as a chalk ticker between the hero and the projects.
 * Decorative duplicate of the tag list, so it stays out of the a11y tree.
 */
export function TagMarquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="mq-track">
        {[0, 1].map((copy) => (
          <span key={copy}>
            {site.focus.map((tag) => (
              <Fragment key={`${copy}-${tag}`}>
                <span>{tag}</span>
                <em>✦</em>
              </Fragment>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
