import { materialSamples, sampleText } from "../../samples";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return materialSamples.map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sample = materialSamples.find((item) => item.slug === slug);
  if (!sample) return new Response("Not found", { status: 404 });
  return new Response("\uFEFF" + sampleText(sample), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="hyunjulab-${sample.slug}-sample.txt"`,
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
    },
  });
}
