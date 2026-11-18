import { getPublicFoiRequests } from "./actions";
import { FoiPortalView } from "./FoiPortalView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function FoiPage() {
    const res = await getPublicFoiRequests();
    const initialRequests = res.requests || [];

    return <FoiPortalView initialRequests={initialRequests} />;
}
