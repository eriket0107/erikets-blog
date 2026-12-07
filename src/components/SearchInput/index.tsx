"use client";

import { Search, X } from "lucide-react";
import { cn, debounce } from "@/utils";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { useRouter } from "@/hooks/useRouter";
interface SearchInputProps {
  className?: string;
  placeholder?: string;
}

export const SearchInput = ({
  className,
  placeholder = "Search posts by title, description, or tags...",
}: SearchInputProps) => {
  const ref = useRef<HTMLInputElement>(null);
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("q") || "");
  const router = useRouter();

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    debounce(() => ref.current?.blur(), 1000)();
  };

  const handleOnClear = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
    setValue("");
    ref.current?.blur();
    router.push(`?${params.toString()}`);
  };

  const handleSetParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`?${params.toString()}`);
  };

  return (
    <div
      className={cn(
        "animate-fade-in-slow sticky top-30 z-40 w-full pt-4 pb-2 md:top-20",
        className,
      )}
    >
      <div className="relative mx-auto flex w-full max-w-2xl items-center">
        <Search
          className={cn(
            "absolute left-3 h-5 w-5 transition-colors",
            "text-muted-foreground",
          )}
          aria-hidden="true"
        />

        <input
          ref={ref}
          type="search"
          value={value}
          onChange={handleOnChange}
          placeholder={placeholder}
          className="h-12 w-full rounded-md border border-input bg-background px-10 py-2 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
          aria-label="Search posts"
          role="searchbox"
          onBlur={() => handleSetParam("q", value)}
        />
        {value && (
          <button
            onClick={handleOnClear}
            className="absolute right-3 rounded text-muted-foreground transition-colors hover:text-foreground focus:ring-2 focus:ring-accent-foreground focus:ring-offset-2 focus:outline-none"
            aria-label="Clear search"
            type="button"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
};
