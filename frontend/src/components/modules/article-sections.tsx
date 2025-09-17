import { useEffect, useMemo, useRef } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getArticles, type ArticleQuery } from "@/services/api";

const placeholderImg: string =
  "https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?ixid=2yJhcHBfaWQiOjEyMDd9?q=80&w=1200&auto=format&fit=crop";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export function ArticleSections({ baseQuery }: { baseQuery?: ArticleQuery }) {
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["sections", baseQuery],
      queryFn: ({ pageParam = 1 }) =>
        getArticles({ ...(baseQuery ?? {}), page: pageParam, per_page: 12 }),
      initialPageParam: 1,
      getNextPageParam: (last) =>
        last.current_page * last.per_page < last.total
          ? last.current_page + 1
          : undefined,
    });

  console.log("pizza data", data);

  const [featured, rightList, grid] = useMemo(() => {
    const items = (data?.pages ?? []).flatMap((p) => p.data);
    const f = items[0];
    const r = items.slice(1, 4);
    const g = items.slice(4);
    return [f, r, g] as const;
  }, [data]);

  // Infinite scroll sentinel
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!hasNextPage || isFetchingNextPage) return;
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) fetchNextPage();
      });
    });
    io.observe(el);
    return () => io.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const isSearching = !!(
    baseQuery?.keyword ||
    baseQuery?.category ||
    baseQuery?.source ||
    baseQuery?.date
  );

  return (
    <div className="space-y-10">
      {isSearching && (
        <h2 className="text-left text-lg font-medium">Search results</h2>
      )}
      {/* Hero Section */}
      <section className="grid items-stretch gap-6 lg:grid-cols-4">
        <div className="lg:col-span-2">
          {isLoading || !featured ? (
            <div className="h-[420px] w-full animate-pulse rounded-none bg-muted" />
          ) : (
            <Link to={featured.url ?? "#"} target="_blank" className="block">
              <Card className="overflow-hidden pt-0">
                <img
                  src={featured.image ?? placeholderImg}
                  alt="featured"
                  className="h-72 w-full object-cover"
                />
                <CardHeader className="border-none">
                  <div className="text-left text-xs text-muted-foreground">
                    {featured.author && <>By {featured.author?.name} •</>}{" "}
                    {formatDate(featured.published_at)}
                  </div>
                  <CardTitle className="text-left text-xl md:text-2xl">
                    {featured.title}
                  </CardTitle>
                  {featured.content && (
                    <CardDescription className="text-left line-clamp-5 text-ellipsis">
                      {featured.content}
                    </CardDescription>
                  )}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {featured.category && (
                      <span className="rounded-full border px-2 py-0.5 text-xs">
                        {featured.category?.name}
                      </span>
                    )}
                    {featured.source && (
                      <span className="rounded-full border px-2 py-0.5 text-xs">
                        {featured.source?.name}
                      </span>
                    )}
                  </div>
                </CardHeader>
              </Card>
            </Link>
          )}
        </div>

        <div className="lg:col-span-2 h-full grid grid-rows-3 gap-4">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-32 animate-pulse rounded-none bg-muted"
                />
              ))
            : rightList?.map((a, idx) => (
                <Link
                  key={`${a.id}-${idx}`}
                  to={a.url ?? "#"}
                  className="grid h-full grid-cols-[200px_1fr] items-stretch gap-4 rounded-none border overflow-hidden no-underline"
                  target="_blank"
                >
                  <img
                    src={a.image ?? placeholderImg}
                    alt="thumb"
                    className="max-h-56 h-full md:max-h-44 w-full object-cover"
                  />
                  <div className="flex min-w-0 flex-col p-3 text-left">
                    <div className="text-xs text-muted-foreground">
                      {a.author && <>By {a.author?.name} •</>}{" "}
                      {formatDate(a.published_at)}
                    </div>
                    <h3 className="truncate text-base font-semibold">
                      {a.title}
                    </h3>
                    {a.content && (
                      <p className="mt-1 text-sm line-clamp-3 text-ellipsis text-muted-foreground">
                        {a.content}
                      </p>
                    )}
                    <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                      {a.category && (
                        <span className="rounded-full border px-2 py-0.5">
                          {a.category.name}
                        </span>
                      )}
                      {a.source && (
                        <span className="rounded-full border px-2 py-0.5">
                          {a.source.name}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
        </div>
      </section>

      {/* All Blog Post Section */}
      <section className="space-y-4">
        <h2 className="text-left text-xl font-semibold">All blog post</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-64 animate-pulse rounded-none bg-muted"
                />
              ))
            : grid?.map((a) => (
                <Link
                  key={a.id}
                  to={a.url ?? "#"}
                  className="block"
                  target="_blank"
                >
                  <Card className="overflow-hidden h-full pt-0">
                    <img
                      src={a.image ?? placeholderImg}
                      alt="thumb"
                      className="h-56 w-full object-cover"
                    />
                    <CardContent className="space-y-2 py-4 text-left">
                      <div className="text-xs text-muted-foreground">
                        {a.author && <>By {a.author?.name} •</>}{" "}
                        {formatDate(a.published_at)}
                      </div>
                      <CardTitle className="text-base line-clamp-2 text-ellipsis font-semibold">
                        {a.title}
                      </CardTitle>
                      {a.content && (
                        <p className="text-sm line-clamp-3 text-ellipsis text-muted-foreground">
                          {a.content}
                        </p>
                      )}
                      <div className="flex gap-2 text-xs text-muted-foreground">
                        {a.category && (
                          <span className="rounded-full border px-2 py-0.5">
                            {a.category.name}
                          </span>
                        )}
                        {a.source && (
                          <span className="rounded-full border px-2 py-0.5">
                            {a.source.name}
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
        </div>

        <div
          ref={sentinelRef}
          className="py-4 text-center text-sm text-muted-foreground"
        >
          {isFetchingNextPage
            ? "Loading more…"
            : hasNextPage
            ? "Scroll to load more"
            : "You have reached the end"}
        </div>
      </section>
    </div>
  );
}
