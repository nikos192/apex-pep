"use client";

export type CatalogueSort = "featured" | "price-asc" | "price-desc" | "name";

const options: { label: string; value: CatalogueSort }[] = [
  { label: "Catalogue order", value: "featured" },
  { label: "Price, low to high", value: "price-asc" },
  { label: "Price, high to low", value: "price-desc" },
  { label: "Name, A to Z", value: "name" },
];

export function SortMenu({ currentSort, onSortChange }: {
  currentSort: CatalogueSort;
  onSortChange: (sort: CatalogueSort) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 sm:text-sm">
      <span>Sort by</span>
      <select
        value={currentSort}
        onChange={(event) => onSortChange(event.target.value as CatalogueSort)}
        className="min-h-11 max-w-44 rounded-md border border-slate-300 bg-white py-2 pl-2.5 pr-1 text-sm font-medium text-slate-900"
      >
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
  );
}
