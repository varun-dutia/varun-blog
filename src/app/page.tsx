"use client";
import LinkButton from "@/components/LinkButton";
import { Title, Text, Stack, Group, Paper, List } from "@mantine/core";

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
          A storyworld about how digital media changes stories
        </Title>

        <Text mt="sm" c="dimmed">
          This site is a curated set of short posts + one interactive narrative experiment. The goal is
          to understand what happens to narrative structure, audience roles, and meaning-making when
          stories live on platforms (not pages).
        </Text>

        <Group mt="lg">
          <LinkButton href="/blog">Read the posts</LinkButton>
          <LinkButton href="/interactive" variant="outline">
            Try the interactive piece
          </LinkButton>
        </Group>
      </Paper>

      <Paper
        p="lg"
        radius="lg"
        style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <Title order={3}>How to navigate</Title>
        <List mt="sm" spacing="xs">
          <List.Item>
            <b>Blog:</b> each post applies one course idea to one real digital artefact (game, podcast,
            news interactive, transmedia project, etc.).
          </List.Item>
          <List.Item>
            <b>Interactive:</b> a short branching narrative demonstrating agency and structure.
          </List.Item>
          <List.Item>
            <b>References:</b> only sources actually used while writing (kept consistent in style).
          </List.Item>
        </List>
      </Paper>
    </Stack>
  );
}