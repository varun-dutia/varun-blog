"use client";

import Link from "next/link";
import { Button, type ButtonProps } from "@mantine/core";

type LinkButtonProps = ButtonProps & {
  href: string;
};

export default function LinkButton({
  href,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link href={href} style={{ textDecoration: "none" }}>
      <Button {...props}>{children}</Button>
    </Link>
  );
}