import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/store/ProductGrid";
import { SearchFilterBar } from "@/components/store/SearchFilterBar";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { useStore } from "@/store/StoreProvider";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shop thoughtful finds — Goodform Market" },
      {
        name: "description",
        content: "Discover useful, well-made things for home, style, tech, and getting outside.",
      },
      { property: "og:title", content: "Shop thoughtful finds — Goodform Market" },
      {
        property: "og:description",
        content: "Discover useful, well-made things for home, style, tech, and getting outside.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { state } = useStore();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [sort, setSort] = useState("featured");

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const matches = PRODUCTS.filter((product) => {
      const matchesCategory = category === "All categories" || product.category === category;
      const searchableText = `${product.name} ${product.category} ${product.description}`;
      return matchesCategory && searchableText.toLocaleLowerCase().includes(normalizedQuery);
    });

    return matches.sort((first, second) => {
      if (sort === "price-low") return first.price - second.price;
      if (sort === "price-high") return second.price - first.price;
      if (sort === "name") return first.name.localeCompare(second.name);
      return first.featuredRank - second.featuredRank;
    });
  }, [category, query, sort]);

  const clearFilters = () => {
    setQuery("");
    setCategory("All categories");
    setSort("featured");
  };

  return (
    <main>
      <section className="hero-band">
        <div className="page-container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">
              <Sparkles aria-hidden="true" className="size-4" />
              Good things, well chosen
            </p>
            <h1 className="hero-title">Everyday things, done better.</h1>
            <p className="hero-description">
              Useful little upgrades, considered classics, and new favorites worth keeping.
            </p>
            <Button asChild className="hero-cta" variant="default">
              <a href="#collection">
                Shop the edit <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
          <div className="hero-still-life" aria-label="A selection of Goodform Market finds">
            <div className="hero-object hero-object--camera" aria-hidden="true">📷</div>
            <div className="hero-object hero-object--headphones" aria-hidden="true">🎧</div>
            <div className="hero-object hero-object--vase" aria-hidden="true">🏺</div>
          </div>
        </div>
      </section>

      <section className="page-container collection-section" id="collection">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">A little bit of everything</p>
            <h2 className="section-title mt-2">The good finds.</h2>
            <p className="section-subtitle">{CATEGORIES.size} considered categories, all in one place.</p>
          </div>
        </div>

        <SearchFilterBar
          category={category}
          categories={Array.from(CATEGORIES)}
          count={visibleProducts.length}
          onCategoryChange={setCategory}
          onClear={clearFilters}
          onQueryChange={setQuery}
          onSortChange={setSort}
          query={query}
          sort={sort}
          totalCount={PRODUCTS.length}
        />
        <ProductGrid products={visibleProducts} stockByProductId={state.stockByProductId} />
      </section>
    </main>
  );
}