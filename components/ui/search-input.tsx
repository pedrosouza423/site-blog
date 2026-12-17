"use client";

import { useRef, useState } from "react";
import { CircleXIcon, SearchIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

// Figma > Componentes > Input (default/active × empty/filled)
export function SearchInput({
  className,
  defaultValue = "",
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "value">) {
  const [value, setValue] = useState(String(defaultValue));
  const ref = useRef<HTMLInputElement>(null);

  return (
    <div
      className={cn(
        "group flex h-10 w-full max-w-[200px] items-center gap-2 rounded-lg border border-gray-400 bg-gray-700 px-3 transition-colors focus-within:border-blue-200 hover:border-gray-300 focus-within:hover:border-blue-200",
        className,
      )}
    >
      <SearchIcon
        size={16}
        aria-hidden
        className={cn(
          "shrink-0 transition-colors group-focus-within:text-blue-200",
          value ? "text-blue-200" : "text-gray-300",
        )}
      />
      <input
        ref={ref}
        type="search"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          onChange?.(e);
        }}
        className="text-body-sm min-w-0 flex-1 bg-transparent text-gray-100 outline-none placeholder:text-gray-300 [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />
      {value && (
        <button
          type="button"
          aria-label="Limpar busca"
          onClick={() => {
            setValue("");
            ref.current?.focus();
          }}
          className="shrink-0 text-gray-300 transition-colors hover:text-gray-100"
        >
          <CircleXIcon size={16} aria-hidden />
        </button>
      )}
    </div>
  );
}
