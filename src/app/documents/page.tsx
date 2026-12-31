import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LabResultsClient } from "@/features/documents/LabResultsClient";
import { getAllBatchDocuments } from "@/server/queries";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Batch Documents" };
export default function DocumentsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Documents" }]} />
      <h1 className="text-2xl font-bold text-charcoal">Batch documents (sample PDFs)</h1>
      <p className="mt-1 mb-6 text-base text-muted">Watermarked synthetic PDF summaries and missing-lot request queue.</p>
      <LabResultsClient documents={getAllBatchDocuments()} />
    </section>
  );
}
