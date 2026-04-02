"use client";
import LinkButton from "@/components/LinkButton";
import { Title, Text, Stack, Paper } from "@mantine/core";

export default function HomePage() {
  return (
    <Stack gap="lg">
      <Paper
        p="xl"
        radius="lg"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Title order={1} style={{ color: "rgba(255,255,255,0.92)" }}>
          Google's Willow Quantum Chip: A Digital News Report
        </Title>

        <Text mt="sm" c="dimmed">
          An interactive news report exploring Google's Willow quantum processor — what it did,
          why the error-correction breakthrough matters, and what it means for the future of computing.
        </Text>

        <Stack mt="lg" gap="xs">
          <LinkButton href="/news">Read the news report</LinkButton>
        </Stack>
      </Paper>
    </Stack>
  );
}
