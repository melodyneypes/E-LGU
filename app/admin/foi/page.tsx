import { getAdminFoiRequests } from "@/app/user/foi/actions";
import { AdminFoiView } from "./AdminFoiView";
import { getSystemSetting } from "@/lib/settings";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminFoiPage() {
    const [res, themeColor] = await Promise.all([
        getAdminFoiRequests(),
        getSystemSetting("theme_color", "#2563eb")
    ]);

    return (
        <AdminFoiView
            initialRequests={res.requests || []}
            themeColor={themeColor}
        />
    );
}
