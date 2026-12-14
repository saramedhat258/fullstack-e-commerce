"use client";

import { VariantOptions } from "@/app/types/types";
import { VariantOptionGroup } from "@/lib/hooks/useProductVariants";

type VariantSelectorProps = {
    optionGroups: VariantOptionGroup[];
    selectedOptions: VariantOptions;
    onSelect: (optionName: string, value: string) => void;
    isOptionAvailable: (optionName: string, value: string) => boolean;
    getOptionStock: (optionName: string, value: string) => number | null;
};

export default function VariantSelector({
    optionGroups,
    selectedOptions,
    onSelect,
    isOptionAvailable,
    getOptionStock,
}: VariantSelectorProps) {
    if (optionGroups.length === 0) return null;

    return (
        <div className="flex flex-wrap gap-8 items-start mb-6">
            {optionGroups.map((group) => {
                const selectedValue = selectedOptions[group.name];

                return (
                    <div key={group.name}>
                        <div className="flex items-center mb-2">
                            <span className="text-sm font-semibold text-brand capitalize">
                                {group.name}
                                {selectedValue && (
                                    <span className="font-normal text-muted ml-1.5">
                                        : {selectedValue}
                                    </span>
                                )}
                            </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {group.values.map((value) => {
                                const isSelected = selectedValue === value;
                                const isAvailable = isOptionAvailable(group.name, value);
                                const optionStock = getOptionStock(group.name, value);

                                const buttonStyle = !isAvailable
                                    ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-70"
                                    : isSelected
                                        ? "bg-ink text-cream border-ink cursor-pointer"
                                        : "bg-white text-ink border-border hover:border-ink cursor-pointer";

                                return (
                                    <button
                                        key={value}
                                        type="button"
                                        disabled={!isAvailable}
                                        onClick={() => onSelect(group.name, value)}
                                        aria-pressed={isSelected}
                                        className={`relative px-4 py-2 rounded-xl border text-sm font-medium transition-colors ${buttonStyle}`}
                                    >
                                        <span>{value}</span>
                                        {optionStock !== null && (
                                            <span className="absolute -bottom-2 -right-1.5 px-1 py-0.5 rounded-full bg-brand text-[10px] leading-none text-cream">
                                                {optionStock} left
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
