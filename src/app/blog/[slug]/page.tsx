import { notFound } from "next/navigation";
import { Title, Text, Stack, Paper, List, Divider, Badge } from "@mantine/core";
import { posts } from "@/content/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return notFound();

  return (
    <Stack gap="md">
      <Badge variant="light" color="brand" w="fit-content">
        {post.week}
      </Badge>

      <Title>{post.title}</Title>
      <Text c="dimmed">{post.guidingQuestion}</Text>

      <Divider opacity={0.25} />

      {post.sections.map((s) => (
        <Paper
          key={s.heading}
          p="lg"
          radius="lg"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <Title order={3}>{s.heading}</Title>
          <List mt="sm" spacing="xs">
            {s.points.map((pt, i) => (
              <List.Item key={i}>{pt}</List.Item>
            ))}
          </List>
        </Paper>
      ))}

      <Paper
        p="lg"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Title order={3}>Reflection prompts</Title>
        <List mt="sm" spacing="xs">
          {post.reflectionPrompts.map((rp, i) => (
            <List.Item key={i}>{rp}</List.Item>
          ))}
        </List>
      </Paper>

      <Paper
        p="lg"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Title order={3}>References used in this post</Title>
        {post.citations.length === 0 ? (
          <Text c="dimmed" mt="xs">
            Add only the sources you genuinely used while writing this post.
          </Text>
        ) : (
          <List mt="sm" spacing="xs">
            {post.citations.map((c) => (
              <List.Item key={c.id}>
                <b>{c.id}:</b> {c.full}
              </List.Item>
            ))}
          </List>
        )}
      </Paper>
    </Stack>
  );
}