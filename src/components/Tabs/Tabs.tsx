import { forwardRef, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { TabsProps } from "./Tabs.types";
import "./Tabs.css";
import { cx } from "../../utils/cx";

const useClientLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      items,
      value,
      defaultValue,
      onValueChange,
      orientation = "horizontal",
      activationMode = "automatic",
      keepMounted = false,
      variant = "underline",
      className,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const firstValue = items.find((item) => !item.disabled)?.value ?? "";
    const [internalValue, setInternalValue] = useState(defaultValue ?? firstValue);
    const selectedValue = value ?? internalValue;
    const activeItem = items.find((item) => item.value === selectedValue) ?? items[0];
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const previousTab = useRef<HTMLButtonElement | null>(null);
    const activeIndex = items.indexOf(activeItem);

    // The indicator lives on the selected tab. Animate from the previous tab's
    // bounds so unequal widths, scrolling and later resizes need no observers.
    useClientLayoutEffect(() => {
      const tab = tabRefs.current[activeIndex];
      const previous = previousTab.current;
      previousTab.current = tab;
      if (
        !tab ||
        !previous?.isConnected ||
        tab === previous ||
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const x = previous.offsetLeft - tab.offsetLeft;
      const y = previous.offsetTop - tab.offsetTop;
      tab.style.setProperty(
        "--_gk-tab-from",
        `translate(${x}px, ${y}px) scale(${previous.offsetWidth / (tab.offsetWidth || 1)}, ${previous.offsetHeight / (tab.offsetHeight || 1)})`
      );
      return () => {
        tab.style.removeProperty("--_gk-tab-from");
      };
    }, [activeIndex, activeItem?.value]);

    const selectTab = (nextValue: string) => {
      setInternalValue(nextValue);
      onValueChange?.(nextValue);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      const direction =
        orientation === "horizontal"
          ? { next: "ArrowRight", previous: "ArrowLeft" }
          : { next: "ArrowDown", previous: "ArrowUp" };
      if (![direction.next, direction.previous, "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const enabled = items
        .map((item, itemIndex) => ({ item, itemIndex }))
        .filter(({ item }) => !item.disabled);
      const current = enabled.findIndex(({ item }) => item.value === items[index].value);
      const target =
        event.key === "Home"
          ? enabled[0]
          : event.key === "End"
            ? enabled[enabled.length - 1]
            : enabled[
                (current + (event.key === direction.next ? 1 : -1) + enabled.length) %
                  enabled.length
              ];
      if (target) {
        if (activationMode === "automatic") {
          selectTab(target.item.value);
        }
        tabRefs.current[target.itemIndex]?.focus();
      }
    };

    if (!activeItem) return null;

    const renderedItems = keepMounted
      ? items
      : items.filter((item) => item.value === activeItem.value);

    return (
      <div
        ref={ref}
        className={cx("gk-tabs", `gk-tabs--${orientation}`, `gk-tabs--${variant}`, className)}
        {...props}
      >
        <div className="gk-tabs__list" role="tablist" aria-orientation={orientation}>
          {items.map((item, index) => {
            const tabId = `gk-tab-${generatedId}-${item.value}`;
            const panelId = `gk-tabpanel-${generatedId}-${item.value}`;
            return (
              <button
                key={item.value}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                className={cx(
                  "gk-tabs__tab",
                  item.value === activeItem.value && "gk-tabs__tab--active"
                )}
                type="button"
                role="tab"
                id={tabId}
                aria-selected={item.value === activeItem.value}
                aria-controls={panelId}
                tabIndex={item.value === activeItem.value ? 0 : -1}
                disabled={item.disabled}
                onClick={() => selectTab(item.value)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        {renderedItems.map((item) => {
          const isActive = item.value === activeItem.value;
          return (
            <div
              key={item.value}
              className="gk-tabs__panel"
              role="tabpanel"
              id={`gk-tabpanel-${generatedId}-${item.value}`}
              aria-labelledby={`gk-tab-${generatedId}-${item.value}`}
              tabIndex={0}
              hidden={!isActive}
            >
              {item.content}
            </div>
          );
        })}
      </div>
    );
  }
);

Tabs.displayName = "Tabs";
