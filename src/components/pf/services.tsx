import { SectionMeta } from "@/components/pf/section-meta";
import { serviceMedia } from "@/lib/content";
import { site } from "@/lib/site";

export function Services() {
  return (
    <section className="pf-services" id="services" aria-label="Services">
      <SectionMeta label="(04) — Services" right="00:04:00:00" />
      <div className="pf-svc">
        {site.services.map((service, i) => {
          const media = serviceMedia[i];
          const reversed = i % 2 === 1;
          return (
            <div
              key={service.index}
              className={`pf-svc-row${reversed ? " rev" : ""}`}
            >
              <div className="pf-svc-inner">
                <span className="pf-svc-num" aria-hidden="true">
                  {service.index}
                </span>
                <div className={`pf-svc-media ${media.type}`}>
                  {media.images.map((src, idx) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={`${src}-${idx}`} src={src} alt="" loading="lazy" />
                  ))}
                </div>
                <div className="pf-svc-body">
                  <h3 className="pf-svc-title">{service.title}</h3>
                  <p className="pf-svc-desc">{service.text}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
