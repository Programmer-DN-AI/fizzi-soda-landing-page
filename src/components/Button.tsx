import { LinkField } from "@prismicio/client";
import { PrismicNextLink } from "@prismicio/next";
import clsx from "clsx";

type Props = {
  buttonLink: LinkField;
  buttonText: string | null;
  className?: string;
  disableNavigation?: boolean;
};

export default function Button({ buttonLink, buttonText, className, disableNavigation }: Props) {
  const isDisabled = Boolean(disableNavigation);

  if (isDisabled) {
    return (
      <a
        className={clsx(
          "rounded-xl bg-orange-600 px-5 py-4 text-center text-xl font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-orange-700 md:text-2xl",
          className,
        )}
        href="#"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        aria-disabled={true}
      >
        {buttonText}
      </a>
    );
  }

  return (
    <PrismicNextLink
      className={clsx(
        "rounded-xl bg-orange-600 px-5 py-4 text-center text-xl font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-orange-700 md:text-2xl",
        className,
      )}
      field={buttonLink}
    >
      {buttonText}
    </PrismicNextLink>
  );
}
