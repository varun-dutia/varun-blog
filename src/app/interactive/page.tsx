"use client";

import { useMemo, useState } from "react";
import { Title, Text, Stack, Paper, Group, Button, Badge, List } from "@mantine/core";

type NodeId = "start" | "feed" | "curated" | "endA" | "endB";

type Node = {
  id: NodeId;
  title: string;
  body: string[];
  choices?: { label: string; to: NodeId; consequence: string }[];
};

const nodes: Node[] = [
  {
    id: "start",
    title: "Interactive Mini-Story: Platform logic as a narrator",
    body: [
      "Placeholder draft: You are trying to follow a story online, but the platform keeps reordering what you see.",
      "Your choices below simulate two narrative structures: feed-driven (algorithmic) vs curated (author-led).",
    ],
    choices: [
      { label: "Follow the feed", to: "feed", consequence: "Sequence becomes unstable; discovery replaces closure." },
      { label: "Follow a curated path", to: "curated", consequence: "Sequence stabilises; coherence increases; agency narrows." },
    ],
  },
  {
    id: "feed",
    title: "Feed-driven path",
    body: [
      "Placeholder draft: The next scene appears because it performs well, not because it belongs next.",
      "You still get a story—but it feels like fragments competing for attention.",
    ],
    choices: [{ label: "Finish", to: "endA", consequence: "Meaning is assembled by the audience from fragments." }],
  },
  {
    id: "curated",
    title: "Curated path",
    body: [
      "Placeholder draft: The story is paced intentionally. You feel guided.",
      "The interface supports immersion, but you cannot meaningfully alter outcomes.",
    ],
    choices: [{ label: "Finish", to: "endB", consequence: "Meaning is shaped by authorial sequence and control." }],
  },
  {
    id: "endA",
    title: "Ending A: Fragmented but participatory",
    body: ["Write your ending in your own words. Keep it short and concept-driven."],
  },
  {
    id: "endB",
    title: "Ending B: Coherent but constrained",
    body: ["Write your ending in your own words. Keep it short and concept-driven."],
  },
];

export default function InteractivePage() {
  const map = useMemo(() => new Map(nodes.map((n) => [n.id, n])), []);
  const [current, setCurrent] = useState<NodeId>("start");
  const [log, setLog] = useState<string[]>([]);

  const node = map.get(current)!;

  function choose(to: NodeId, consequence: string) {
    setLog((prev) => [...prev, consequence]);
    setCurrent(to);
  }

  function restart() {
    setCurrent("start");
    setLog([]);
  }

  return (
    <Stack gap="lg">
      <Title>Interactive</Title>
      <Text c="dimmed">
        This piece demonstrates how structure can be shaped by platform rules (feed) versus authorial
        sequencing (curation). Rewrite the story text in your own words.
      </Text>

      <Paper
        p="xl"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Group justify="space-between" mb="sm">
          <Badge variant="light" color="brand">
            branching narrative
          </Badge>
          <Button variant="subtle" onClick={restart}>
            Restart
          </Button>
        </Group>

        <Title order={2}>{node.title}</Title>
        {node.body.map((p, i) => (
          <Text key={i} mt="sm" c="dimmed">
            {p}
          </Text>
        ))}

        <Group mt="lg">
          {node.choices?.map((c) => (
            <Button key={c.to} onClick={() => choose(c.to, c.consequence)}>
              {c.label}
            </Button>
          ))}
        </Group>
      </Paper>

      <Paper
        p="lg"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Title order={3}>What changed because of your choices?</Title>
        {log.length === 0 ? (
          <Text c="dimmed" mt="xs">
            Make a choice above to generate an interpretation log.
          </Text>
        ) : (
          <List mt="sm" spacing="xs">
            {log.map((l, idx) => (
              <List.Item key={idx}>{l}</List.Item>
            ))}
          </List>
        )}

        <Title order={3} mt="lg">
          Reflection (write 4–6 lines)
        </Title>
        <List mt="sm" spacing="xs">
          <List.Item>Where did the “story” feel most coherent, and why?</List.Item>
          <List.Item>Where did you feel most agency, and was it meaningful?</List.Item>
          <List.Item>What does this suggest about digital narrative and platform affordances?</List.Item>
        </List>
      </Paper>
    </Stack>
  );
}