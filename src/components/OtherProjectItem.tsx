import { JSX } from "react/jsx-runtime";
import { getTranslations } from "next-intl/server";
import { ExtLink } from "./ExtLink";

export const OtherProjectItem = async ({
  locale,
  titleKey,
  descriptionKey,
  links,
}: {
  locale: string;
  titleKey: string;
  descriptionKey: string;
  links: { titleKey: string; href: string; urlTextKey: string }[];
}): Promise<JSX.Element> => {
  const t = await getTranslations({ locale, namespace: "portfolio" });

  return (
    <details className="ml-8 mt-2 open:mb-8 last:open:mb-0">
      <summary className="cursor-pointer text-left text-lg font-semibold">
        <span className="inline">{t(titleKey)}</span>
      </summary>
      <div className="portfolioParagraph">
        <p>{t(descriptionKey)}</p>
        <ul className="mt-1">
          {links.map(({ titleKey: linkTitleKey, href, urlTextKey }) => (
            <li key={href}>
              {t(linkTitleKey)}: <ExtLink href={href}>{t(urlTextKey)}</ExtLink>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
};
