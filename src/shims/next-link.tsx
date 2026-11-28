// Plain anchor stand-in for next/link so the template components run under Vite.
import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const Link = ({ href, ...rest }: Props) => <a href={href || "#"} {...rest} />;

export default Link;
