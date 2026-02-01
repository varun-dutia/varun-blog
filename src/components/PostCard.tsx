"use client";

import Link from "next/link";
import { Card, Text, Title, Badge, Group } from "@mantine/core";
import type { Post } from "@/content/posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Card
      withBorder
      radius="lg"
      p="lg"
      style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.06)" }}
    >
      <Group justify="space-between" mb="xs">
        <Badge variant="light" color="brand">
          {post.week}
        </Badge>
      </Group>

      <Title order={3}>
        <Link href={`/blog/${post.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
          {post.title}
        </Link>
      </Title>

      <Text mt="xs" c="dimmed">
        {post.excerpt}
      </Text>
    </Card>
  );
}