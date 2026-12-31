import { Globe, MapPin, Monitor, Shield } from "lucide-react";
import { heading, lead, wrap } from "@/components/directory";

const facts = [
  { icon: MapPin, title: "Office location", text: "The office city and country listed by the source.", limit: "It is not proof of authorization." },
  { icon: Globe, title: "Service market", text: "Supported markets, once confirmed.", limit: "An office does not imply market coverage." },
  { icon: Monitor, title: "Delivery mode", text: "Remote or on-site, as described or source-labeled.", limit: "It is not a promise of availability." },
  { icon: Shield, title: "Authorization", text: "Exact jurisdiction and service, where permitted.", limit: "For regulated services, check the authoritative source." },
];

export default function LocationFacts() {
  return (
    <section className="py-16 lg:py-24">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_60.16%]`}>
        <div>
          <h2 className={`${heading} max-w-[400px]`}>Where a firm is based isn’t where it’s authorized</h2>
          <p className={`${lead} max-w-[400px] text-[#4A5560]`}>Read location, market, delivery and authorization as four separate facts.</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {facts.map(({ icon: Icon, title, text, limit }) => (
            <li key={title} className="rounded-3xl border border-[#14202B]/10 bg-white p-6">
              <Icon aria-hidden className="h-6 w-6 text-[#0B6E69]" />
              <h3 className="mt-3.5 text-[19px] font-bold leading-7">{title}</h3>
              <p className="mt-1.5 text-base leading-6 text-[#4A5560]">{text}</p>
              <p className="mt-3 text-base font-semibold leading-6">{limit}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
