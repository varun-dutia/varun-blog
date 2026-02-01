"use client";

import { references } from "@/content/references";
import { Title, Text, Stack, Paper, List } from "@mantine/core";

const refs = references ?? [];

export default function ReferencesPage() {
  return (
    <Stack gap="lg">
      <Title>References</Title>
      <Text c="dimmed">
        Only include sources you genuinely used. Keep one citation style consistently (APA or Harvard).
      </Text>

      <Paper
        p="lg"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        {refs.length === 0 ? (
          <Text c="dimmed">
            Add your bibliography entries in <code>src/content/references.ts</code>.
          </Text>
        ) : (
          <List spacing="sm">
            {refs.map((r) => (
              <List.Item key={r.id}>
                <b>{r.id}:</b> {r.full}
                <Text size="xs" c="dimmed" mt={4}>
                  Used in: {r.usedIn.join(", ")}
                </Text>
              </List.Item>
            ))}
          </List>
        )}
      </Paper>
    </Stack>
  );
}