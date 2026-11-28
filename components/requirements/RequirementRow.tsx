"use client";

/* eslint-disable @next/next/no-img-element -- static export: thumbnails are pre-resized WebP files. */
import Link from "next/link";
import { Package, Trash } from "lucide-react";
import { useId, useState } from "react";
import type { RequirementItem } from "@/types/requirements";
import { announce } from "@/lib/announce";
import { categoryStyle } from "@/lib/colors";
import { routes } from "@/lib/routes";
import { removeRequirement, updateRequirement } from "@/lib/requirements-store";
import { formatQuantity } from "@/lib/units";
import { QuantityInput } from "./QuantityInput";

/** One editable line in "My requirements". Changes are saved as you type. */
export function RequirementRow({ item, index }: { item: RequirementItem; index: number }) {
  const id = useId();
  const [quantity, setQuantity] = useState(formatQuantity(item.quantity));
  const [showNotes, setShowNotes] = useState(Boolean(item.notes));
  const units = item.units.includes(item.unit) ? item.units : [item.unit, ...item.units];

  return (
    <li
      className="grid grid-cols-[64px_minmax(0,1fr)] gap-x-4 gap-y-4 rounded-[22px] border-2 border-ink bg-paper p-4 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-x-5 sm:p-5"
      style={categoryStyle(item.color)}
    >
      <div className="relative size-16 overflow-hidden rounded-2xl border-2 border-ink bg-(--cat-soft) sm:size-[88px]">
        {item.thumb ? (
          <img src={item.thumb} alt="" width={88} height={88} className="h-full w-full bg-paper object-contain p-1.5" loading="lazy" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-(--cat-ink)" aria-hidden="true">
            <Package className="size-7" strokeWidth={1.6} />
          </div>
        )}
        <span
          className="font-display absolute -top-0.5 -left-0.5 flex size-6 items-center justify-center rounded-br-xl border-r-2 border-b-2 border-ink bg-sun text-label font-extrabold"
          aria-hidden="true"
        >
          {index + 1}
        </span>
      </div>

      <div className="min-w-0">
        <span className="tag">
          {item.subcategoryName ? `${item.categoryName} › ${item.subcategoryName}` : item.categoryName}
        </span>
        <h3 className="mt-1.5 font-sans text-[17px] leading-snug font-extrabold">
          <span className="sr-only">{index + 1}. </span>
          <Link href={routes.product(item.slug)} className="link">
            {item.name}
          </Link>
        </h3>
        {item.brand && <p className="text-small font-semibold text-muted">{item.brand}</p>}
      </div>

      <div className="col-span-2 grid gap-3 sm:col-span-1 sm:col-start-2 sm:grid-cols-[minmax(0,190px)_minmax(0,160px)_1fr] sm:items-end">
        <div>
          <label htmlFor={`${id}-qty`} className="label">
            Quantity
          </label>
          <QuantityInput
            id={`${id}-qty`}
            label={`quantity of ${item.name}`}
            value={quantity}
            onChange={setQuantity}
            onCommit={(value) => updateRequirement(item.id, { quantity: value })}
          />
        </div>
        <div>
          <label htmlFor={`${id}-unit`} className="label">
            Unit
          </label>
          <select
            id={`${id}-unit`}
            value={item.unit}
            onChange={(event) => updateRequirement(item.id, { unit: event.target.value })}
            className="field rounded-full"
          >
            {units.map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </div>
        <div className="flex h-[50px] items-center gap-4 sm:justify-end">
          {!showNotes && (
            <button type="button" onClick={() => setShowNotes(true)} className="link text-body font-bold whitespace-nowrap">
              + Add a note
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              removeRequirement(item.id);
              announce(`${item.name} removed from your requirements.`);
            }}
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-body font-semibold text-muted transition-colors hover:bg-[#fde2df] hover:text-danger"
          >
            <Trash className="size-4" aria-hidden="true" />
            Remove<span className="sr-only"> {item.name}</span>
          </button>
        </div>
      </div>

      {showNotes && (
        <div className="col-span-2 sm:col-span-1 sm:col-start-2">
          <label htmlFor={`${id}-notes`} className="label">
            Notes for this product <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id={`${id}-notes`}
            defaultValue={item.notes}
            onChange={(event) => updateRequirement(item.id, { notes: event.target.value })}
            rows={2}
            maxLength={500}
            placeholder="Size, finish, colour or where it will be used"
            className="field min-h-[72px]"
          />
        </div>
      )}
    </li>
  );
}
