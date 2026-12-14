"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import type { CmsImage } from "@/types/cms";
import { CloudinaryUpload } from "./CloudinaryUpload";
import { inputClass } from "./form-utils";

/**
 * Gallery editor shared by project and news forms. Every photo has its own
 * alt-text input, and the "Add photo" tile sits at the end of the grid.
 */
export function GalleryField({
  gallery,
  onChange,
}: {
  gallery: CmsImage[];
  onChange: (next: CmsImage[]) => void;
}) {
  return (
    <div className="space-y-3">
      <label className="block text-[11px] uppercase tracking-[0.22em] text-foreground/65">
        Gallery{" "}
        <span className="text-foreground/40 normal-case tracking-normal text-[12px]">
          (optional)
        </span>
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {gallery.map((img, i) => (
          <div key={i} className="space-y-2">
            <div className="relative aspect-square bg-surface-alt overflow-hidden border border-foreground/10">
              <Image
                src={img.url}
                alt={img.alt}
                fill
                unoptimized
                sizes="(min-width: 640px) 33vw, 50vw"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => onChange(gallery.filter((_, j) => j !== i))}
                className="absolute top-2 right-2 bg-background/90 backdrop-blur-sm p-1 hover:bg-background transition-colors"
                aria-label="Remove image"
              >
                <Trash2 size={14} />
              </button>
            </div>
            <input
              type="text"
              placeholder="Alt text (describe the photo)"
              value={img.alt}
              onChange={(e) =>
                onChange(
                  gallery.map((g, j) =>
                    j === i ? { ...g, alt: e.target.value } : g,
                  ),
                )
              }
              className={inputClass}
            />
          </div>
        ))}
        <CloudinaryUpload
          variant="tile"
          label=""
          value={undefined}
          onChange={(img) => {
            if (img) onChange([...gallery, img]);
          }}
        />
      </div>
    </div>
  );
}
