import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/providers/use-toast";
import {
  getAuthors,
  getPreferences,
  updatePreferences,
  type PreferencesInput,
} from "@/services/api";

import { getSources, getCategories } from "@/services/api";
import { useEffect } from "react";

const PreferencesPage = () => {
  const queryClient = useQueryClient();
  const { data: allSources } = useQuery({
    queryKey: ["sources"],
    queryFn: getSources,
  });
  const { data: allCategories } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
  const { data: allAuthors } = useQuery({
    queryKey: ["authors"],
    queryFn: getAuthors,
  });
  const { data } = useQuery({ queryKey: ["prefs"], queryFn: getPreferences });
  const { register, handleSubmit, reset } = useForm<PreferencesInput>({
    defaultValues: data ?? { sources: [], categories: [], authors: [] },
  });
  const { toast } = useToast();

  console.log("pizza", data);

  const mutation = useMutation({
    mutationFn: updatePreferences,
    onSuccess: (prefs: PreferencesInput) => {
      queryClient.setQueryData(["prefs"], prefs);
      toast({ variant: "success", title: "Preferences saved" });
    },
    onError: () =>
      toast({ variant: "destructive", title: "Failed to save preferences" }),
  });

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);

  const onSubmit = (values: PreferencesInput) => mutation.mutate(values);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Preferences</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <h2 className="font-medium mb-4 bg-gray-100 p-3 rounded">Sources</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {allSources?.map((s) => (
              <label key={s.id} className="flex items-center gap-2">
                <Checkbox value={s.id} {...register("sources")} />
                <span className="text-sm line-clamp-1 text-ellipsis">
                  {s.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-medium mb-4 bg-gray-100 p-3 rounded">
            Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {allCategories?.map((c) => (
              <label key={c.id} className="flex items-center gap-2">
                <Checkbox value={c.id} {...register("categories")} />
                <span className="text-sm line-clamp-1 text-ellipsis">
                  {c.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-medium mb-4 bg-gray-100 p-3 rounded">Authors</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {allAuthors?.map((a) => (
              <label key={a.id} className="flex items-center gap-2">
                <Checkbox value={a.id} {...register("authors")} />
                <span className="text-sm line-clamp-1 text-ellipsis">
                  {a.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Updating..." : "Update"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PreferencesPage;
