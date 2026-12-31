import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { events, formatDate } from "@/lib/content";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/veranstaltungen/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = events.find((e) => e.slug === slug);
  return { title: item?.title ?? "Veranstaltung" };
}

export default function VeranstaltungPage(){
//  params,
//}: PageProps<"/veranstaltungen/[slug]">) {
//  const { slug } = await params;
//  const item = events.find((e) => e.slug === slug);
//  if (!item) notFound();

  return (
    <>
      <PageHeader
        title="Heilige Messe"
        crumbs={[
          { label: "Aktuelles", href: "/aktuelles" },
          { label: "Veranstaltungen", href: "/veranstaltungen" },
        ]}
      />
      <Prose>
        <p className="text-sm text-foreground/50">
 {/*         {formatDate(item.date)} · {item.time} · {item.location} */}
        </p>
 {/*        <p className="text-lg">{item.teaser}</p> */}
        <p style={{ textAlign: 'justify'}}>
          Sie sind herzlich eingeladen, an der Heiligen Messe teilzunehmen.<br />
          Zelebrant: Pfarrer Prof. Dr. Blumenthal     
        </p>
      </Prose>
    </>
  );
}
