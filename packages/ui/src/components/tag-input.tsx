/**
 * @registry name="tag-input" type="ui" title="Tag Input" description="Accessible keyword/recipient tag input for Decree 30 distribution lists (Nơi nhận) and research keywords." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "./badge";

export interface TagInputProps {
  initialTags?: string[];
  placeholder?: string;
  onChange?: (tags: string[]) => void;
  className?: string;
}

export function TagInput({
  initialTags = ["Phòng Đào tạo", "Văn thư lưu trữ"],
  placeholder = "Nhập đơn vị nhận rồi nhấn Enter...",
  onChange,
  className,
}: TagInputProps) {
  const [tags, setTags] = React.useState<string[]>(initialTags);
  const [draft, setDraft] = React.useState("");

  const addTag = () => {
    const clean = draft.trim();
    if (!clean || tags.includes(clean)) return;
    const next = [...tags, clean];
    setTags(next);
    setDraft("");
    onChange?.(next);
  };

  return (
    <div
      className={cn(
        "gov-input-surface flex flex-wrap items-center gap-1.5 p-2 min-h-[42px]",
        className,
      )}
    >
      {tags.map((tag) => (
        <Badge key={tag} variant="default" size="sm" className="gap-1">
          <span>{tag}</span>
          <button
            type="button"
            aria-label={`Gỡ ${tag}`}
            onClick={() => {
              const next = tags.filter((t) => t !== tag);
              setTags(next);
              onChange?.(next);
            }}
            className="text-[var(--gov-muted)] hover:text-[var(--gov-danger)] cursor-pointer font-semibold"
          >
            ×
          </button>
        </Badge>
      ))}
      <input
        type="text"
        aria-label={placeholder}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            addTag();
          }
        }}
        placeholder={placeholder}
        className="flex-1 min-w-[140px] bg-transparent px-1.5 py-0.5 text-[0.8125rem] text-[var(--gov-text)] rounded-[var(--gov-radius-sm)] focus-visible:outline-2 focus-visible:outline-[var(--gov-primary)]"
      />
    </div>
  );
}
