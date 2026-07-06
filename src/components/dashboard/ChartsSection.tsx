"use client";
import { lazy, Suspense } from "react";
import { ChartSkeleton } from "@/components/Charts/ChartSkeleton";

const IntensityBySector = lazy(() =>
  import("@/components/Charts/IntensityBySector").then((m) => ({ default: m.IntensityBySector }))
);
const RegionDistribution = lazy(() =>
  import("@/components/Charts/RegionDistribution").then((m) => ({ default: m.RegionDistribution }))
);
const YearVsIntensity = lazy(() =>
  import("@/components/Charts/YearVsIntensity").then((m) => ({ default: m.YearVsIntensity }))
);
const TopicDistribution = lazy(() =>
  import("@/components/Charts/TopicDistribution").then((m) => ({ default: m.TopicDistribution }))
);
const LikelihoodVsRelevance = lazy(() =>
  import("@/components/Charts/LikelihoodVsRelevance").then((m) => ({ default: m.LikelihoodVsRelevance }))
);
const SectorRadar = lazy(() =>
  import("@/components/Charts/SectorRadar").then((m) => ({ default: m.SectorRadar }))
);
const TopicTreemap = lazy(() =>
  import("@/components/Charts/TopicTreemap").then((m) => ({ default: m.TopicTreemap }))
);
const TopCountries = lazy(() =>
  import("@/components/Charts/TopCountries").then((m) => ({ default: m.TopCountries }))
);

export function ChartsSection() {
  return (
    <div id="charts" className="space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Analytics &amp; Charts
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        <Suspense fallback={<ChartSkeleton title="Intensity by Sector" />}>
          <IntensityBySector />
        </Suspense>
        <Suspense fallback={<ChartSkeleton title="Region Distribution" />}>
          <RegionDistribution />
        </Suspense>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Suspense fallback={<ChartSkeleton title="Year vs Intensity" />}>
          <YearVsIntensity />
        </Suspense>
        <Suspense fallback={<ChartSkeleton title="Topic Distribution" />}>
          <TopicDistribution />
        </Suspense>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Suspense fallback={<ChartSkeleton title="Likelihood vs Relevance" />}>
          <LikelihoodVsRelevance />
        </Suspense>
        <Suspense fallback={<ChartSkeleton title="Sector Comparison" />}>
          <SectorRadar />
        </Suspense>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Suspense fallback={<ChartSkeleton title="Topic Breakdown" />}>
          <TopicTreemap />
        </Suspense>
        <Suspense fallback={<ChartSkeleton title="Top Countries" />}>
          <TopCountries />
        </Suspense>
      </div>
    </div>
  );
}
