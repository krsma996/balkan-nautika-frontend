import type { FooterGroup } from "../models/FooterModel.types";

type Props = FooterGroup;

export const FooterQuickSearch = ({ id, label, items }: Props) => {
  if (!items || items.length === 0) return null;

  const headingId = `footer-group-${id}`;

  return (
    <nav aria-labelledby={headingId}>
      <h3 id={headingId} className="text-lg font-extrabold tracking-[-0.02em] text-white">
        {label}
      </h3>
      <ul className="mt-5">
        {items.map((item) => (
          <li key={item.id} className="break-inside-avoid">
            <a
              href={item.href}
              className="inline-block rounded-sm py-1.5 text-[15px] leading-6 text-[#C3CDDB] decoration-[#8BA7C5] decoration-2 underline-offset-[6px] transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C5]"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};