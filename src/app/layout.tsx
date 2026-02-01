"use client";

import "@mantine/core/styles.css";
import { MantineProvider, createTheme, Container, Paper, Text, Divider } from "@mantine/core";
import SiteNav from "@/components/SiteNav";

const theme = createTheme({
  // Subtle dark: not pure black; softer contrast
  colors: {
    brand: [
      "#eef3ff",
      "#d9e3ff",
      "#b0c6ff",
      "#86a8ff",
      "#5b8cff",
      "#3f7cff",
      "#2f68db",
      "#2555b0",
      "#1f4a99",
      "#183d80",
    ],
  },
  primaryColor: "brand",
  defaultRadius: "md",
  fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial",
  headings: {
    fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial",
    fontWeight: "650",
  },
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "radial-gradient(1200px 600px at 20% 0%, #1b2232 0%, #0f1218 60%, #0b0d12 100%)",
        }}
      >
        <MantineProvider theme={theme} defaultColorScheme="dark">
          <SiteNav />

          <Container size="md" py="xl">
            <Paper
              p="md"
              radius="lg"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <Text size="sm" c="dimmed">
                <b style={{ color: "rgba(255,255,255,0.9)" }}>Note:</b> Rewrite all placeholder text in
                your own words and verify every citation you include.
              </Text>
            </Paper>

            <Divider my="lg" opacity={0.25} />

            {children}
          </Container>
        </MantineProvider>
      </body>
    </html>
  );
}