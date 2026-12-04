import { Skeleton } from "@/components/ui/skeleton";

export function DestinationsMapSkeleton() {
    return (
        <section className="pt-8 md:pt-12 pb-8 md:pb-12 px-6 max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-0">
                <div className="space-y-4 w-full max-w-sm">
                    <Skeleton className="h-3 w-24 rounded-full" />
                    <Skeleton className="h-10 md:h-12 w-full rounded-full" />
                </div>
                <Skeleton className="h-3 w-56 rounded-full" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 mt-6 md:mt-10">
                <div className="lg:order-1 lg:col-span-5">
                    <div className="rounded-[2rem] ring-1 ring-slate-200 overflow-hidden">
                        <Skeleton className="aspect-[16/10] w-full rounded-none" />
                        <div className="p-5 md:p-6 space-y-3">
                            <Skeleton className="h-3 w-24 rounded-full" />
                            <Skeleton className="h-5 w-3/4 rounded-full" />
                            <Skeleton className="h-3 w-full rounded-full" />
                            <Skeleton className="h-3 w-5/6 rounded-full" />
                            <Skeleton className="h-9 w-full rounded-[2rem]" />
                        </div>
                    </div>
                </div>
                <div className="lg:order-2 lg:col-span-7">
                    <Skeleton className="h-full min-h-[260px] md:min-h-[420px] w-full rounded-[2rem]" />
                </div>
            </div>
        </section>
    );
}
