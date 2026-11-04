import prisma from "@/lib/db/prisma";
import { PublicOrdinancesView } from "./components/PublicOrdinancesView";
import { FALLBACK_LEGISLATIVE_DOCS, mergeByKey } from "@/lib/landing-fallbacks";

export default async function PublicOrdinancesPage() {
    // Fetch all legislative documents
    const rawDocuments = await prisma.legislativeDocument.findMany({
        orderBy: { dateApproved: "desc" }
    }).catch(() => []);

    const documents = mergeByKey(rawDocuments as any[], FALLBACK_LEGISLATIVE_DOCS, "referenceNumber");

    return <PublicOrdinancesView initialDocuments={documents as any[]} />;
}
