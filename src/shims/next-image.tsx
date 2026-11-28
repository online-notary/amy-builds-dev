// Lets the Ovro template's Next.js components run under Vite:
// Vite imports images as URL strings, Next.js as { src } objects.
import type { ImgHTMLAttributes } from "react";

type Src = string | { src: string };
type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: Src; priority?: boolean; fill?: boolean };

const Image = ({ src, priority: _priority, fill: _fill, ...rest }: Props) => (
  <img src={typeof src === "string" ? src : src.src} {...rest} />
);

export default Image;
