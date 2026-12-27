import OpenToday from "../OpenToday";
import { site } from "../../lib/site";

export default function FactsBand() {
  return (
    <section aria-label="At a glance" className="bg-wine px-5 text-paper dsk:px-0">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 py-[30px] text-center dsk:grid-cols-3 dsk:gap-8">
        <div>
          Open today
          <br />
          <OpenToday />
        </div>
        <div>
          Find us
          <br />
          <b>
            {site.street}, {site.cityLine}
          </b>
        </div>
        <div>
          Call us
          <br />
          <b>
            <a href={site.phoneHref} className="hover:underline">
              {site.phone}
            </a>
          </b>
        </div>
      </div>
    </section>
  );
}
