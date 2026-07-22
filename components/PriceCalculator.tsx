"use client";

import { useMemo, useState } from "react";
import { Calculator, ReceiptText } from "lucide-react";

import type { PropertyCategory, PropertyIntent, PropertyTemplate } from "@/types";

type PriceCalculatorProps = {
  price: string;
  category: PropertyCategory;
  intent: PropertyIntent;
  template: PropertyTemplate;
  isAmanoraProject?: boolean;
};

function parseIndianPrice(price: string) {
  const cleaned = price.replace(/,/g, "");
  const match = cleaned.match(/(?:rs\.?\s*)?([\d.]+)/i);

  if (!match) return null;

  const value = Number.parseFloat(match[1]);
  const lowerPrice = cleaned.toLowerCase();

  if (!Number.isFinite(value)) return null;
  if (lowerPrice.includes("crore") || lowerPrice.includes("cr")) {
    return value * 10000000;
  }
  if (lowerPrice.includes("lac") || lowerPrice.includes("lakh")) {
    return value * 100000;
  }

  return value;
}

function formatRupees(value: number) {
  return `Rs${Math.round(value).toLocaleString("en-IN")}`;
}

function isRentListing(category: PropertyCategory, intent: PropertyIntent) {
  return (
    intent === "Rent" ||
    category === "Residential Rent" ||
    category === "Commercial Lease"
  );
}

export function PriceCalculator({
  price,
  category,
  intent,
  template,
  isAmanoraProject = false
}: PriceCalculatorProps) {
  const [chargeRate, setChargeRate] = useState(7.8);
  const [years, setYears] = useState(1);
  const baseAmount = useMemo(() => parseIndianPrice(price), [price]);
  const rentListing = isRentListing(category, intent);

  if (!baseAmount || template === "under-construction") {
    return null;
  }

  if (rentListing) {
    const rentRows = Array.from({ length: years }, (_, index) => {
      const year = index + 1;
      const monthlyRent = baseAmount * Math.pow(1.06, index);

      return {
        year,
        monthlyRent
      };
    });
    const firstMonthRent = rentRows[0]?.monthlyRent ?? baseAmount;
    const twoMonthAdvance = firstMonthRent * 2;
    const initialPayable = firstMonthRent + twoMonthAdvance;

    return (
      <article className="rounded-lg border border-line bg-white p-6 shadow-card">
        <div className="flex items-center gap-2">
          <Calculator size={21} className="text-emerald-700" aria-hidden="true" />
          <h2 className="text-2xl font-semibold text-ink">Rent calculator</h2>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted">
          Standard rent escalation is calculated at 6% per year after the
          first year.
        </p>

        <label className="mt-5 block">
          <span className="text-sm font-semibold text-ink">Agreement tenure</span>
          <select
            className="field mt-2"
            value={years}
            onChange={(event) => setYears(Number(event.target.value))}
          >
            {[1, 2, 3, 4, 5].map((year) => (
              <option key={year} value={year}>
                {year} {year === 1 ? "year" : "years"}
              </option>
            ))}
          </select>
        </label>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-ivory p-4">
            <p className="text-xs font-semibold uppercase text-muted">
              First month rent
            </p>
            <p className="mt-2 text-lg font-semibold text-ink">
              {formatRupees(firstMonthRent)}
            </p>
          </div>
          <div className="rounded-lg bg-ivory p-4">
            <p className="text-xs font-semibold uppercase text-muted">
              Two-month advance
            </p>
            <p className="mt-2 text-lg font-semibold text-ink">
              {formatRupees(twoMonthAdvance)}
            </p>
          </div>
          <div className="rounded-lg bg-emerald-700 p-4 text-white">
            <p className="text-xs font-semibold uppercase text-white/68">
              Initial payable
            </p>
            <p className="mt-2 text-lg font-semibold">
              {formatRupees(initialPayable)}
            </p>
          </div>
        </div>

        <div className="mt-5 divide-y divide-line rounded-lg border border-line">
          {rentRows.map((row) => (
            <div
              key={row.year}
              className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
            >
              <span className="font-semibold text-ink">Year {row.year}</span>
              <span className="font-semibold text-emerald-800">
                {formatRupees(row.monthlyRent)} / month
              </span>
            </div>
          ))}
        </div>
      </article>
    );
  }

  const charges = baseAmount * (chargeRate / 100);
  const finalPrice = baseAmount + charges;

  return (
    <article className="rounded-lg border border-line bg-white p-6 shadow-card">
      <div className="flex items-center gap-2">
        <ReceiptText size={21} className="text-emerald-700" aria-hidden="true" />
        <h2 className="text-2xl font-semibold text-ink">Final price estimate</h2>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">
        Resale prices are shown as basic cost. This calculator estimates stamp
        duty, registration and other closing charges separately.
      </p>

      <label className="mt-5 block">
        <span className="flex items-center justify-between gap-4 text-sm font-semibold text-ink">
          <span>
            {isAmanoraProject
              ? "Amanora estimated charges"
              : "Estimated charges"}
          </span>
          <span>{chargeRate.toFixed(1)}%</span>
        </span>
        <input
          type="range"
          min={7.7}
          max={7.9}
          step={0.1}
          value={chargeRate}
          onChange={(event) => setChargeRate(Number(event.target.value))}
          className="mt-3 w-full accent-emerald-700"
        />
      </label>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-ivory p-4">
          <p className="text-xs font-semibold uppercase text-muted">Basic cost</p>
          <p className="mt-2 text-lg font-semibold text-ink">
            {formatRupees(baseAmount)}
          </p>
        </div>
        <div className="rounded-lg bg-ivory p-4">
          <p className="text-xs font-semibold uppercase text-muted">
            Estimated charges
          </p>
          <p className="mt-2 text-lg font-semibold text-ink">
            {formatRupees(charges)}
          </p>
        </div>
        <div className="rounded-lg bg-emerald-700 p-4 text-white">
          <p className="text-xs font-semibold uppercase text-white/68">
            Estimated final price
          </p>
          <p className="mt-2 text-lg font-semibold">{formatRupees(finalPrice)}</p>
        </div>
      </div>

      <p className="mt-4 rounded-lg bg-brass-100/18 px-4 py-3 text-sm font-semibold leading-6 text-brass-700">
        {isAmanoraProject
          ? "Amanora resale closing charges usually fall between 7.7% and 7.9%."
          : "Use this as a closing-cost estimate for resale listings."}{" "}
        Final amount should be verified before token or agreement.
      </p>
    </article>
  );
}
