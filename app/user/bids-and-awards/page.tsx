import { BidsAndAwardsView } from "./BidsAndAwardsView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function BidsAndAwardsPage() {
    return <BidsAndAwardsView />;
}
