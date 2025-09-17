import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { getCategories, getSources } from "@/services/api";

export type Filters = {
  keyword?: string;
  category?: string;
  source?: string;
  date?: string;
};

export function ArticleFilters({
  initial,
  onApply,
  onClear,
  isBusy,
}: {
  initial?: Filters;
  onApply: (f: Filters) => void;
  onClear: () => void;
  isBusy?: boolean;
}) {
  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
  const { data: sources } = useQuery({
    queryKey: ["sources"],
    queryFn: getSources,
  });
  const { register, handleSubmit, reset } = useForm<Filters>({
    defaultValues: { keyword: "", ...initial },
  });

  useEffect(() => {
    reset({ keyword: "", ...initial });
  }, [initial, reset]);

  return (
    <form
      onSubmit={handleSubmit(onApply)}
      className="grid gap-3 md:grid-cols-6"
    >
      <Input
        placeholder="Search..."
        className="md:col-span-2"
        {...register("keyword")}
      />
      <Select {...register("category")}>
        <option value="">All Categories</option>
        {categories?.map((c) => (
          <option key={c.id} value={c.name}>
            {c.name}
          </option>
        ))}
      </Select>
      <Select {...register("source")}>
        <option value="">All Sources</option>
        {sources?.map((s) => (
          <option key={s.id} value={s.name}>
            {s.name}
          </option>
        ))}
      </Select>
      <Input type="date" {...register("date")} />
      <div className="md:col-span-6 flex gap-2">
        <Button type="submit" disabled={isBusy}>
          Apply
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            reset({ keyword: "", category: "", source: "", date: "" });
            onClear();
          }}
        >
          Clear
        </Button>
      </div>
    </form>
  );
}
