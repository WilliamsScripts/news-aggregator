import {
  ArticleFilters,
  type Filters,
} from "@/components/modules/article-filters";
import { ArticleSections } from "@/components/modules/article-sections";
import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { routes } from "@/routing/routes";

export default function HomePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initial: Filters = useMemo(
    () => ({
      keyword: searchParams.get("keyword") || "",
      category: searchParams.get("category") || "",
      source: searchParams.get("source") || "",
      date: searchParams.get("date") || "",
    }),
    [searchParams]
  );

  const [baseQuery, setBaseQuery] = useState<Filters>(initial);

  const apply = (f: Filters) => {
    setBaseQuery(f);
    const next = new URLSearchParams();
    Object.entries(f).forEach(([k, v]) => {
      if (v) next.set(k, v);
    });
    navigate({ pathname: routes.home, search: `?${next.toString()}` });
  };

  const clear = () => {
    setBaseQuery({});
    navigate({ pathname: routes.home });
  };

  // Keep local state in sync if user navigates back/forward
  if (
    baseQuery.keyword !== initial.keyword ||
    baseQuery.category !== initial.category ||
    baseQuery.source !== initial.source ||
    baseQuery.date !== initial.date
  ) {
    // update lazily to avoid loops
    setBaseQuery(initial);
  }

  return (
    <div className="space-y-8">
      <ArticleFilters initial={initial} onApply={apply} onClear={clear} />
      <ArticleSections baseQuery={baseQuery} />
    </div>
  );
}
