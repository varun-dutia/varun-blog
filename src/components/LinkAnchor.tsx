"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Anchor, type AnchorProps } from "@mantine/core";

type LinkAnchorProps = Omit<AnchorProps, "href" | "component"> & {
  href: string;
  children: ReactNode;
};

export default function LinkAnchor({ href, children, ...props }: LinkAnchorProps) {
  // Renders a single <a> element by letting Mantine's Anchor render the anchor
  // while delegating navigation to Next.js Link.
  return (
    <Anchor component={Link} href={href} {...props}>
      {children}
    </Anchor>
  );
}