import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SearchFilterBarProps {
  query: string;
  category: string;
  sort: string;
  categories: string[];
  count: number;
  totalCount: number;
  onQueryChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: string) => void;
  onClear: () => void;
}

export function SearchFilterBar({
  query,
  category,
  sort,
  categories,
  count,
  totalCount,
  onQueryChange,
  onCategoryChange,
  onSortChange,
  onClear,
}: SearchFilterBarProps) {
  return (
    <div aria-label="Search and filter products" className="filter-bar">
      <div className="filter-control">
        <Label className="filter-label" htmlFor="product-search">Search the collection</Label>
        <div className="relative">
          <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="filter-input pl-9"
            id="product-search"
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Try ‘linen’ or ‘home’"
            type="search"
            value={query}
          />
        </div>
      </div>
      <div className="filter-control">
        <Label className="filter-label" htmlFor="category-filter">Category</Label>
        <Select onValueChange={onCategoryChange} value={category}>
          <SelectTrigger aria-label="Filter by category" className="filter-select-trigger" id="category-filter">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All categories">All categories</SelectItem>
            {categories.map((entry) => <SelectItem key={entry} value={entry}>{entry}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="filter-control">
        <Label className="filter-label" htmlFor="sort-products">Sort by</Label>
        <Select onValueChange={onSortChange} value={sort}>
          <SelectTrigger aria-label="Sort products" className="filter-select-trigger" id="sort-products">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured</SelectItem>
            <SelectItem value="price-low">Price: low to high</SelectItem>
            <SelectItem value="price-high">Price: high to low</SelectItem>
            <SelectItem value="name">Name: A to Z</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div aria-live="polite" className="result-count">
        {count} of {totalCount} finds
      </div>
      {(query || category !== "All categories" || sort !== "featured") && (
        <Button aria-label="Clear search and filters" className="col-span-full justify-self-start" onClick={onClear} size="sm" variant="ghost">
          <X aria-hidden="true" /> Clear filters
        </Button>
      )}
    </div>
  );
}