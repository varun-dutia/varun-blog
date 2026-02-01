import { Title, Text, Stack, SimpleGrid } from "@mantine/core";
import { posts } from "@/content/posts";
import PostCard from "@/components/PostCard";

export default function BlogIndexPage() {
  return (
    <Stack gap="md">
      <Title>Blog</Title>
      <Text c="dimmed">
        Each post links one module theme to one real digital artefact. The content below is scaffolded;
        rewrite and expand in your own words.
      </Text>

      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </SimpleGrid>
    </Stack>
  );
}