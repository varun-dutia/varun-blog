"use client";

import {
  Title,
  Text,
  Stack,
  Paper,
  Badge,
  Group,
  Grid,
  Divider,
  Anchor,
  List,
  Box,
  SimpleGrid,
} from "@mantine/core";

const stats = [
  {
    value: "105",
    unit: "qubits",
    label: "Chip size",
    description: "Superconducting qubits on the Willow processor",
  },
  {
    value: "< 5",
    unit: "minutes",
    label: "Benchmark time",
    description: "Time Willow took to complete the sampling task",
  },
  {
    value: "10²⁵",
    unit: "years",
    label: "Classical equivalent",
    description: "How long the fastest supercomputer would need for the same task",
  },
];

const furtherReading = [
  {
    label: "Google Blog — Willow announcement (December 2024)",
    href: "https://blog.google/technology/research/google-willow-quantum-chip/",
  },
  {
    label: "Nature — Below threshold quantum error correction (Acharya et al., 2024)",
    href: "https://www.nature.com/articles/s41586-024-08449-y",
  },
  {
    label: "Google Quantum AI — Official site",
    href: "https://quantumai.google/",
  },
  {
    label: "IBM Research — Quantum computing explainer",
    href: "https://research.ibm.com/topics/quantum-computing",
  },
  {
    label: "MIT Technology Review — What Willow actually means",
    href: "https://www.technologyreview.com/2024/12/09/1108028/google-says-its-new-quantum-chip-can-do-in-5-minutes-what-would-take-supercomputers-10-septillion-years/",
  },
];

export default function NewsPage() {
  return (
    <Stack gap="xl">
      {/* Header */}
      <Stack gap="xs">
        <Group gap="xs">
          <Badge variant="light" color="brand">Technology</Badge>
          <Badge variant="outline" color="gray">December 2024</Badge>
          <Badge variant="outline" color="gray">Quantum Computing</Badge>
        </Group>

        <Title order={1} style={{ color: "rgba(255,255,255,0.95)", lineHeight: 1.2 }}>
          Google's Willow Chip: The Quantum Breakthrough That Rewrites the Rulebook
        </Title>

        <Text c="dimmed" size="sm">
          Published December 2024 · Interactive News Report · IS30380 Digital Storytelling
        </Text>
      </Stack>

      <Divider opacity={0.2} />

      {/* Intro */}
      <Text size="lg" style={{ color: "rgba(255,255,255,0.85)", lineHeight: 1.7 }}>
        In December 2024, Google unveiled Willow — a 105-qubit quantum processor that completed a
        standard benchmark computation in under five minutes. The same task would take the world's
        fastest classical supercomputers an estimated 10 septillion years (10²⁵). That number is
        longer than the age of the universe. This is not a minor upgrade. It is a signal that the
        rules of computing may be about to change.
      </Text>

      {/* Stats */}
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
        {stats.map((s) => (
          <Paper
            key={s.label}
            p="lg"
            radius="lg"
            style={{
              background: "rgba(63,124,255,0.07)",
              border: "1px solid rgba(63,124,255,0.25)",
              textAlign: "center",
            }}
          >
            <Text size="xl" fw={800} style={{ color: "rgba(255,255,255,0.95)", fontSize: "2rem" }}>
              {s.value}
            </Text>
            <Text size="sm" fw={600} c="brand.4">
              {s.unit}
            </Text>
            <Text size="xs" fw={700} mt={4} style={{ color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {s.label}
            </Text>
            <Text size="xs" c="dimmed" mt={4}>
              {s.description}
            </Text>
          </Paper>
        ))}
      </SimpleGrid>

      {/* Video embed */}
      <Paper
        p="lg"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Text size="sm" fw={600} c="dimmed" mb="sm" style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Watch · Google Quantum AI
        </Text>
        {/* Replace the src below with the YouTube embed URL for the Willow announcement video */}
        <Box
          style={{
            position: "relative",
            paddingBottom: "56.25%",
            height: 0,
            overflow: "hidden",
            borderRadius: 8,
          }}
        >
          <iframe
            src="https://www.youtube.com/embed/W7ppd_RY-UE"
            title="Google Willow Quantum Chip"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              border: "none",
              borderRadius: 8,
            }}
          />
        </Box>
        <Text size="xs" c="dimmed" mt="xs">
          Source: Google Quantum AI, YouTube. Replace embed URL if this video is unavailable.
        </Text>
      </Paper>

      {/* Section 1 */}
      <Paper
        p="xl"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Title order={2} mb="md">What is Willow, and what did it do?</Title>
        <Stack gap="sm">
          <Text style={{ lineHeight: 1.8, color: "rgba(255,255,255,0.82)" }}>
            Willow is a superconducting quantum chip developed at Google's Quantum AI campus in Santa
            Barbara, California. It contains 105 qubits — the quantum equivalent of the bits used in
            classical computers. Unlike classical bits, which can only be 0 or 1, qubits can exist in
            multiple states at once through a property called superposition. This allows quantum
            computers to explore many possible solutions to a problem simultaneously.
          </Text>
          <Text style={{ lineHeight: 1.8, color: "rgba(255,255,255,0.82)" }}>
            The benchmark task used to test Willow is called Random Circuit Sampling (RCS). It is a
            mathematically complex problem specifically designed to be hard for classical computers
            but tractable for quantum ones. Willow completed it in under five minutes. Google's
            previous quantum chip, Sycamore, completed a similar task in 200 seconds in 2019 —
            which was already considered a major milestone. Willow is a significant leap beyond that.
          </Text>
          <Text style={{ lineHeight: 1.8, color: "rgba(255,255,255,0.82)" }}>
            The results were published in the peer-reviewed journal{" "}
            <Anchor
              href="https://www.nature.com/articles/s41586-024-08449-y"
              target="_blank"
              rel="noopener noreferrer"
              c="brand.4"
            >
              Nature
            </Anchor>
            , lending the claim scientific credibility beyond a corporate press release.
          </Text>
        </Stack>
      </Paper>

      {/* Pull quote */}
      <Paper
        p="xl"
        radius="lg"
        style={{
          background: "rgba(63,124,255,0.08)",
          border: "1px solid rgba(63,124,255,0.3)",
          borderLeft: "4px solid rgba(63,124,255,0.8)",
        }}
      >
        <Text size="xl" fw={600} style={{ color: "rgba(255,255,255,0.9)", fontStyle: "italic", lineHeight: 1.5 }}>
          "Willow makes state-of-the-art progress on a key challenge in quantum computing: reducing
          errors exponentially as we scale up using more qubits."
        </Text>
        <Text size="sm" c="dimmed" mt="sm">— Hartmut Neven, Founder, Google Quantum AI</Text>
      </Paper>

      {/* Section 2 */}
      <Paper
        p="xl"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Title order={2} mb="md">The real breakthrough: error correction</Title>
        <Stack gap="sm">
          <Text style={{ lineHeight: 1.8, color: "rgba(255,255,255,0.82)" }}>
            The benchmark number is dramatic, but the deeper story is about error correction. Qubits
            are extraordinarily fragile. They can be disrupted by heat, vibration, electromagnetic
            interference — almost anything. This fragility means errors accumulate rapidly as you add
            more qubits, and historically, larger quantum chips have been less reliable, not more.
          </Text>
          <Text style={{ lineHeight: 1.8, color: "rgba(255,255,255,0.82)" }}>
            Google's team showed that with Willow, the opposite is happening for the first time: as
            they add more qubits, the error rate goes <em>down</em>. This is called operating below
            the error correction threshold, and it has been a theoretical milestone in the field for
            decades. Achieving it in practice is a fundamentally different kind of result — it
            suggests that scaling up to the qubit counts needed for practical applications is now a
            realistic engineering goal rather than a theoretical one.
          </Text>
          <Text style={{ lineHeight: 1.8, color: "rgba(255,255,255,0.82)" }}>
            Think of it this way: previously, every new qubit you added also added noise. Now, Google
            is demonstrating that adding qubits can actually clean up the computation. That shifts
            the fundamental constraint from "can we build it?" to "how fast can we scale it?".
          </Text>
        </Stack>
      </Paper>

      {/* Section 3 */}
      <Paper
        p="xl"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Title order={2} mb="md">What does this mean in the real world?</Title>
        <Stack gap="sm">
          <Text style={{ lineHeight: 1.8, color: "rgba(255,255,255,0.82)" }}>
            The potential applications of mature quantum computing are enormous. In medicine, quantum
            simulations could model molecular interactions at a level of precision impossible for
            classical computers — accelerating drug discovery. In materials science, they could help
            design more efficient solar cells or room-temperature superconductors. In logistics and
            finance, they could optimise problems with billions of variables.
          </Text>
          <Text style={{ lineHeight: 1.8, color: "rgba(255,255,255,0.82)" }}>
            There is also a significant concern: cryptography. Most of the internet's security relies
            on encryption systems (like RSA) that are hard for classical computers to break. A
            sufficiently powerful quantum computer could break them. Intelligence agencies and
            governments are already racing to develop{" "}
            <Anchor
              href="https://csrc.nist.gov/projects/post-quantum-cryptography"
              target="_blank"
              rel="noopener noreferrer"
              c="brand.4"
            >
              post-quantum cryptography standards
            </Anchor>
            . Willow is not yet powerful enough to threaten current encryption — experts estimate
            millions of qubits would be needed for that — but its error-correction milestone makes
            that future feel closer.
          </Text>
        </Stack>
      </Paper>

      {/* Section 4 */}
      <Paper
        p="xl"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Title order={2} mb="md">Should we be excited — or cautious?</Title>
        <Stack gap="sm">
          <Text style={{ lineHeight: 1.8, color: "rgba(255,255,255,0.82)" }}>
            Both. The RCS benchmark Willow solved is not a practically useful computation. It was
            designed specifically to stress quantum computers. No real-world industry problem was
            solved in those five minutes. Critics, including researchers at IBM, point out that
            classical algorithms for RCS are also improving, and the comparison is not always
            straightforward.
          </Text>
          <Text style={{ lineHeight: 1.8, color: "rgba(255,255,255,0.82)" }}>
            What Willow does establish is a credible path. The two obstacles it addressed — error
            correction scaling and benchmark performance — were the ones most cited as blocking
            practical quantum advantage. Clearing both, even on narrow tests, is meaningful evidence
            that the engineering roadmap is sound.
          </Text>
          <Text style={{ lineHeight: 1.8, color: "rgba(255,255,255,0.82)" }}>
            Google, IBM, Microsoft, and a growing number of startups are all investing heavily in
            this space. The race is not just about who builds the biggest chip — it is about who
            first demonstrates quantum advantage on a problem that matters: simulating a drug,
            optimising a supply chain, or cracking an encryption key. Willow does not cross that
            line. But it moves it meaningfully closer.
          </Text>
        </Stack>
      </Paper>

      {/* Further reading */}
      <Paper
        p="xl"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Title order={3} mb="md">Further Reading</Title>
        <List spacing="sm">
          {furtherReading.map((link) => (
            <List.Item key={link.href}>
              <Anchor
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                c="brand.4"
                size="sm"
              >
                {link.label}
              </Anchor>
            </List.Item>
          ))}
        </List>
      </Paper>

      {/* References */}
      <Paper
        p="xl"
        radius="lg"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Title order={3} mb="md">References (APA)</Title>
        <Stack gap="xs">
          {[
            "Acharya, R., et al. (2024). Quantum error correction below the surface code threshold. Nature, 638, 920–926. https://doi.org/10.1038/s41586-024-08449-y",
            "Google Quantum AI. (2024, December 9). Meet Willow, our state-of-the-art quantum chip. Google Blog. https://blog.google/technology/research/google-willow-quantum-chip/",
            "National Institute of Standards and Technology. (2024). Post-quantum cryptography. https://csrc.nist.gov/projects/post-quantum-cryptography",
            "Savage, N. (2024, December 9). Google says its new quantum chip can do in 5 minutes what would take supercomputers 10 septillion years. MIT Technology Review. https://www.technologyreview.com/2024/12/09/1108028/",
          ].map((ref, i) => (
            <Text key={i} size="sm" c="dimmed" style={{ lineHeight: 1.6 }}>
              {ref}
            </Text>
          ))}
        </Stack>
        <Text size="xs" c="dimmed" mt="md" style={{ fontStyle: "italic" }}>
          Verify all citations before submission. Add any additional sources you used while writing.
        </Text>
      </Paper>
    </Stack>
  );
}
