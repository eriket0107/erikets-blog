import { PageWrapper } from "@/components/PageWrapper";
import { Skeleton } from "@/components/ui/skeleton";

const LoadingBlog = () => {
  return (
    <PageWrapper>
      {/* Title Skeleton */}
      <Skeleton className="animate-fade-in-fast mx-auto mb-8 h-12 w-[200px] max-w-full" />

      {/* SearchInput Skeleton */}
      <Skeleton className="animate-fade-in-fast mx-auto mb-8 h-12 w-full max-w-[400px]" />

      {/* Results count Skeleton (conditionally rendered in BlogPage) */}
      <Skeleton className="animate-fade-in-fast mx-auto mb-6 h-200 w-full" />

      {/* VirtualizedPostFeed Skeletons */}
      <div className="animate-fade-in-slow space-y-6">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="mx-auto h-1000 w-full max-w-3xl" />
        ))}
      </div>
    </PageWrapper>
  );
};

export default LoadingBlog;
