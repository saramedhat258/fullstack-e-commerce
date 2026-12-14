import { IVariant, VariantOptions } from "@/app/types/types";
import { useCallback, useMemo, useState } from "react";

export type VariantOptionGroup = {
    name: string;
    values: string[];
};

type ProductVariantInput = {
    variants?: IVariant[];
    totalStock: number;
};

/**
 * Checks whether a given option value has at least one in-stock variant
 * matching all previously selected option groups.
 */
function hasAvailableVariant(
    variants: IVariant[],
    precedingSelected: [string, string][],
    optionName: string,
    value: string
): boolean {
    return variants.some((variant) => {
        if ((variant.stock ?? 0) <= 0) return false;
        if (variant.options?.[optionName] !== value) return false;
        return precedingSelected.every(
            ([key, selectedVal]) => variant.options?.[key] === selectedVal
        );
    });
}

export function useProductVariants(product: ProductVariantInput) {
    const [selectedOptions, setSelectedOptions] = useState<VariantOptions>({});

    const variants = useMemo(() => product.variants ?? [], [product.variants]);
    const hasVariants = variants.length > 0;

    // Extract dynamic option groups (e.g., Color, Size, Phone Model, Design) in order
    const optionGroups = useMemo<VariantOptionGroup[]>(() => {
        const groupMap = new Map<string, Set<string>>();

        for (const variant of variants) {
            for (const [key, value] of Object.entries(variant.options ?? {})) {
                if (!groupMap.has(key)) {
                    groupMap.set(key, new Set());
                }
                if (value) {
                    groupMap.get(key)!.add(value);
                }
            }
        }

        return Array.from(groupMap.entries()).map(([name, values]) => ({
            name,
            values: Array.from(values),
        }));
    }, [variants]);

    const isOptionAvailable = useCallback(
        (optionName: string, value: string): boolean => {
            const groupIndex = optionGroups.findIndex((g) => g.name === optionName);
            const precedingSelected: [string, string][] = optionGroups
                .slice(0, groupIndex === -1 ? 0 : groupIndex)
                .map((g) => [g.name, selectedOptions[g.name] ?? ""] as [string, string])
                .filter(([, selectedVal]) => Boolean(selectedVal));

            return hasAvailableVariant(variants, precedingSelected, optionName, value);
        },
        [optionGroups, selectedOptions, variants]
    );

    const selectOption = useCallback(
        (optionName: string, value: string) => {
            setSelectedOptions((prev) => {
                const next: VariantOptions = { ...prev };

                if (next[optionName] === value) {
                    delete next[optionName];
                } else {
                    next[optionName] = value;
                }

                // Clear any subsequent selected option that is no longer in stock with the updated earlier options
                const changedIndex = optionGroups.findIndex((g) => g.name === optionName);
                for (let i = changedIndex + 1; i < optionGroups.length; i++) {
                    const group = optionGroups[i];
                    const chosenValue = next[group.name];
                    if (!chosenValue) continue;

                    const precedingSelected: [string, string][] = optionGroups
                        .slice(0, i)
                        .map((g) => [g.name, next[g.name] ?? ""] as [string, string])
                        .filter(([, val]) => Boolean(val));

                    if (!hasAvailableVariant(variants, precedingSelected, group.name, chosenValue)) {
                        delete next[group.name];
                    }
                }

                return next;
            });
        },
        [optionGroups, variants]
    );

    const isSelectionComplete = useMemo(() => {
        if (!hasVariants) return true;
        return optionGroups.every((group) => Boolean(selectedOptions[group.name]));
    }, [hasVariants, optionGroups, selectedOptions]);

    const selectedVariant = useMemo(() => {
        if (!hasVariants || !isSelectionComplete) return null;

        return (
            variants.find((variant) =>
                optionGroups.every(
                    (group) => variant.options?.[group.name] === selectedOptions[group.name]
                )
            ) ?? null
        );
    }, [hasVariants, isSelectionComplete, optionGroups, selectedOptions, variants]);

    const availableStock = hasVariants
        ? (selectedVariant?.stock ?? 0)
        : product.totalStock;

    // Resolve images array for the current selection (exact variant first, or first matching partial variant)
    const activeVariantImages = useMemo<string[]>(() => {
        if (!hasVariants) return [];

        const activeSelections = Object.entries(selectedOptions).filter(([, val]) =>
            Boolean(val)
        );
        if (activeSelections.length === 0) return [];

        if (selectedVariant?.images && selectedVariant.images.length > 0) {
            return selectedVariant.images;
        }

        const matchingWithImages = variants.filter(
            (variant) =>
                Array.isArray(variant.images) &&
                variant.images.length > 0 &&
                activeSelections.every(
                    ([key, val]) => variant.options?.[key] === val
                )
        );

        return (
            matchingWithImages.find((v) => (v.stock ?? 0) > 0)?.images ??
            matchingWithImages[0]?.images ??
            []
        );
    }, [hasVariants, selectedOptions, selectedVariant, variants]);

    // Returns exact stock for a button in the final option group once all preceding groups are selected.
    const getOptionStock = useCallback(
        (optionName: string, value: string): number | null => {
            if (optionGroups.length === 0) return null;
            const groupIndex = optionGroups.findIndex((g) => g.name === optionName);
            if (groupIndex !== optionGroups.length - 1) return null;

            const precedingGroups = optionGroups.slice(0, groupIndex);
            const hasAllPreceding = precedingGroups.every((g) =>
                Boolean(selectedOptions[g.name])
            );
            if (!hasAllPreceding) return null;

            const matched = variants.find(
                (variant) =>
                    variant.options?.[optionName] === value &&
                    precedingGroups.every(
                        (g) => variant.options?.[g.name] === selectedOptions[g.name]
                    )
            );

            const stock = Number(matched?.stock ?? 0);
            return stock > 0 ? stock : null;
        },
        [optionGroups, selectedOptions, variants]
    );

    const canAddToCart = isSelectionComplete && availableStock > 0;

    return {
        optionGroups,
        selectedOptions,
        selectOption,
        isOptionAvailable,
        getOptionStock,
        selectedVariant,
        activeVariantImages,
        availableStock,
        hasVariants,
        isSelectionComplete,
        canAddToCart,
    };
}