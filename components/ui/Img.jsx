import { getImageProps } from "next/image";

// Same optimized srcset/sizes as next/image, rendered as a plain <img>.
// next/image is a client component, so every <Image> is hydrated and its props are sent again
// in the RSC payload; with 100+ menu cards on the home page that cost is most of the TBT.
// Use <Image> only where it adds something (e.g. `preload` on the LCP hero image).
export default function Img(props) {
  const { props: imgProps } = getImageProps(props);
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- alt is passed through
  return <img {...imgProps} />;
}
