import { css, type Interpolation } from "styled-components";

const sizes = {
  desktop: 992,
  tablet: 768,
  phone: 576
};

type MediaLabel = keyof typeof sizes;
type MediaFn = (
  strings: TemplateStringsArray,
  ...interpolations: Interpolation<object>[]
) => ReturnType<typeof css>;

const media = (Object.keys(sizes) as MediaLabel[]).reduce(
  (acc, label) => {
    acc[label] = (strings, ...interpolations) => css`
      @media (max-width: ${sizes[label] / 16}em) {
        ${css(strings, ...interpolations)};
      }
    `;

    return acc;
  },
  {} as Record<MediaLabel, MediaFn>
);

export default media;
