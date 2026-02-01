"use client";

import { Group, Title, Box, Badge } from "@mantine/core";
import { usePathname } from "next/navigation";
import LinkAnchor from "./LinkAnchor";

const items = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/interactive", label: "Interactive" },
  { href: "/references", label: "References" },
];

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <Box
      px="md"
      py="md"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backdropFilter: "blur(10px)",
        background: "rgba(10,12,18,0.65)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Group justify="space-between">
        <Group gap="sm">
          <div>
            <Title order={4} style={{ margin: 0, color: "rgba(255,255,255,0.92)" }}>
              Digital Storytelling Blog
            </Title>
          </div>
          <Badge variant="light" color="brand">
            storyworld
          </Badge>
        </Group>

        <Group gap="md">
          {items.map((it) => {
            const active = pathname === it.href || (it.href !== "/" && pathname?.startsWith(it.href));
            return (
              <LinkAnchor
                key={it.href}
                href={it.href}
                style={{
                  padding: "8px 10px",
                  borderRadius: 10,
                  color: active ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.65)",
                  background: active ? "rgba(106,166,255,0.12)" : "transparent",
                  border: active ? "1px solid rgba(106,166,255,0.35)" : "1px solid transparent",
                }}
              >
                {it.label}
              </LinkAnchor>
            );
          })}
        </Group>
      </Group>
    </Box>
  );
}