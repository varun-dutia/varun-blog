"use client";
import { Title, Text, Stack, Paper, List } from "@mantine/core";

export default function AboutPage() {
  return (
    <Stack gap="lg">
      <Title>About this project</Title>

      <Paper
        p="lg"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Text c="dimmed">
          <b style={{ color: "rgba(255,255,255,0.9)" }}>Placeholder draft:</b> I built this blog as a
          “storyworld” rather than a diary. Each entry tests one idea about digital storytelling by
          analysing a real digital artefact and reflecting on how interaction, platform design, and
          audience participation reshape narrative.
        </Text>
      </Paper>

      <Paper
        p="lg"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Title order={3}>My guiding lens</Title>
        <Text mt="xs" c="dimmed">
          When stories become digital, the “reader” is often also a navigator, participant, and
          co-producer of meaning. This changes how stories are structured and how they are experienced.
        </Text>

        <Title order={3} mt="lg">
          What this site includes
        </Title>
        <List mt="sm" spacing="xs">
          <List.Item>6–8 posts aligned to weekly themes (narrative, transmedia, interactivity, games, sound, news).</List.Item>
          <List.Item>One interactive narrative artefact (branching, choice-based).</List.Item>
          <List.Item>A consolidated references page (only what I truly used).</List.Item>
        </List>

        <Title order={3} mt="lg">
          What I’m testing
        </Title>
        <List mt="sm" spacing="xs">
          <List.Item>How interactivity shifts narrative authority (who controls sequence and outcomes).</List.Item>
          <List.Item>How platforms shape reading and attention (links, feeds, fragments, interfaces).</List.Item>
          <List.Item>How different media formats carry story differently (sound vs text vs games).</List.Item>
        </List>
      </Paper>
    </Stack>
  );
}