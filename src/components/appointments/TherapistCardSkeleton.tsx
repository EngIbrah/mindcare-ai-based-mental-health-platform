import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function TherapistCardSkeleton() {
  return (
    <Card className="cursor-pointer transition-all duration-300 hover:shadow-md border-[#4ECDC4]/10 bg-gradient-to-br from-[#1A2A44]/10 to-background/95 rounded-xl">
      <CardHeader className="p-4 sm:p-6 pb-4 sm:pb-6">
        <div className="flex items-start gap-3 sm:gap-4">
          <Skeleton className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#4ECDC4]/20" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 sm:h-5 w-28 sm:w-32 bg-[#4ECDC4]/10" />
            <Skeleton className="h-3 sm:h-4 w-20 sm:w-24 bg-[#4ECDC4]/10" />
            <div className="flex items-center gap-1 sm:gap-2 mt-2">
              <Skeleton className="h-3 sm:h-4 w-14 sm:w-16 bg-[#4ECDC4]/10" />
              <Skeleton className="h-3 sm:h-4 w-16 sm:w-20 bg-[#4ECDC4]/10" />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 sm:p-6 space-y-3 sm:space-y-4">
        <div className="flex items-center gap-1 sm:gap-2">
          <Skeleton className="w-3 sm:w-4 h-3 sm:h-4 bg-[#4ECDC4]/10" />
          <Skeleton className="h-3 sm:h-4 w-20 sm:w-24 bg-[#4ECDC4]/10" />
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <Skeleton className="w-3 sm:w-4 h-3 sm:h-4 bg-[#4ECDC4]/10" />
          <Skeleton className="h-3 sm:h-4 w-28 sm:w-32 bg-[#4ECDC4]/10" />
        </div>
        <Skeleton className="h-10 sm:h-12 w-full bg-[#4ECDC4]/10" />
        <Skeleton className="h-5 sm:h-6 w-16 sm:w-20 bg-[#4ECDC4]/10" />
      </CardContent>
    </Card>
  );
}

export function TherapistCardsLoading() {
  // This will show 6 skeleton cards
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <TherapistCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}