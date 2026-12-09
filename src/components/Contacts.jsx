import { site } from "../content/site.js";

const icons = {
  whatsapp: (
    <path d="M4.2 19.8l1.2-4.1A7.6 7.6 0 1 1 12 20a7.7 7.7 0 0 1-3.7-.9l-4.1 1.2zm6-3.1c1.6.9 3.3.6 4.3-.4 1.1-1 1.5-2.7.6-4.2-.7-1.2-2-1.9-3.3-1.6-.9.2-1.5.8-1.5.8l-1.7-.5-.5 1.7s.6.6.8 1.5c.3 1.3 1 2.3 2.3 2.7z" />
  ),
  call: (
    <path d="M6.6 3.5l2.1 3.2-1.6 1.6a10.6 10.6 0 0 0 4.6 4.6l1.6-1.6 3.2 2.1-.5 3.1c-.1.6-.6 1-1.2 1A14.4 14.4 0 0 1 2.5 5.2c0-.6.4-1.1 1-1.2l3.1-.5z" />
  ),
  email: (
    <>
      <rect x="2.8" y="5.2" width="18.4" height="13.6" rx="1.6" />
      <path d="M3.6 6.4L12 12.8l8.4-6.4" />
    </>
  ),
  map: (
    <>
      <path d="M12 21s6.6-6.3 6.6-11A6.6 6.6 0 0 0 5.4 10c0 4.7 6.6 11 6.6 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
};

export default function Contacts({ labels }) {
  const items = [
    { key: "whatsapp", href: site.whatsapp, label: labels.whatsapp, blank: true },
    { key: "call", href: site.phoneHref, label: labels.call },
    { key: "email", href: "mailto:" + site.email, label: labels.email },
    { key: "map", href: site.mapUrl, label: labels.map, blank: true },
  ];
  return (
    <div className="contacts">
      {items.map((it) => (
        <a
          key={it.key}
          className={"contacts__btn contacts__btn--" + it.key}
          href={it.href}
          aria-label={it.label}
          title={it.label}
          {...(it.blank ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">{icons[it.key]}</svg>
        </a>
      ))}
    </div>
  );
}
