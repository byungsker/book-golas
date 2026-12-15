"use client";

import type { HTMLAttributes } from "react";
import {
  BLabBottomBar,
  BLabButton,
  BLabCard,
  BLabEmptyState,
  BLabErrorState,
  BLabPressableWrapper,
  BLabRetryButton,
  BLabSegmentedControl,
  BLabSnackbar,
  BLabTabBar,
  BLabTextField,
} from "@byungsker/blab-design-system";
import type {
  BLabBottomBarProps,
  BLabButtonProps,
  BLabCardProps,
  BLabEmptyStateProps,
  BLabErrorStateProps,
  BLabLoadingStateProps,
  BLabPressableWrapperProps,
  BLabRetryButtonProps,
  BLabSegmentedControlProps,
  BLabSnackbarProps,
  BLabTabBarProps,
  BLabTextFieldProps,
} from "@byungsker/blab-design-system";

function consumerClassName(className: string | undefined) {
  return ["bookgolas-consumer-blab", className].filter(Boolean).join(" ");
}

export function ConsumerButton({ className, ...props }: BLabButtonProps) {
  return <BLabButton {...props} className={consumerClassName(className)} />;
}

export function ConsumerCard({ className, ...props }: BLabCardProps) {
  return <BLabCard {...props} className={consumerClassName(className)} />;
}

export function ConsumerTextField({ className, ...props }: BLabTextFieldProps) {
  return <BLabTextField {...props} className={consumerClassName(className)} />;
}

type ConsumerLoadingStateProps = BLabLoadingStateProps & Omit<
  HTMLAttributes<HTMLDivElement>,
  "aria-busy" | "aria-live" | "className" | "role"
>;

export function ConsumerLoadingState({
  label,
  size = "medium",
  className,
  ...props
}: ConsumerLoadingStateProps) {
  const lines = size === "small"
    ? ["w-2/3", "w-full"]
    : size === "large"
      ? ["w-1/3", "w-full", "w-5/6", "w-3/4"]
      : ["w-1/3", "w-full", "w-5/6"];

  return (
    <div
      {...props}
      className={consumerClassName(["w-full", className].filter(Boolean).join(" "))}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="animate-pulse space-y-3 motion-reduce:animate-none">
        <div className="h-4 w-36 rounded-md bg-[var(--blab-glass-fill)]" />
        <div className="space-y-2">
          {lines.map((width, index) => (
            <div key={index} className={`h-3 ${width} rounded-md bg-[var(--blab-glass-fill)]`} />
          ))}
        </div>
        {size !== "small" ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="h-20 rounded-2xl border border-[var(--blab-glass-border)] bg-[var(--blab-glass-fill)]" />
            <div className="h-20 rounded-2xl border border-[var(--blab-glass-border)] bg-[var(--blab-glass-fill)]" />
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function ConsumerEmptyState({ className, ...props }: BLabEmptyStateProps) {
  return <BLabEmptyState {...props} className={consumerClassName(className)} />;
}

export function ConsumerErrorState({ className, ...props }: BLabErrorStateProps) {
  return <BLabErrorState {...props} className={consumerClassName(className)} />;
}

export function ConsumerRetryButton({ className, ...props }: BLabRetryButtonProps) {
  return <BLabRetryButton {...props} className={consumerClassName(className)} />;
}

export function ConsumerSnackbar({ className, ...props }: BLabSnackbarProps) {
  return <BLabSnackbar {...props} className={consumerClassName(className)} />;
}

export function ConsumerPressable({ className, ...props }: BLabPressableWrapperProps) {
  return <BLabPressableWrapper {...props} className={consumerClassName(className)} />;
}

export function ConsumerTabBar({ className, ...props }: BLabTabBarProps) {
  return <BLabTabBar {...props} className={consumerClassName(className)} />;
}

export function ConsumerBottomBar({ className, ...props }: BLabBottomBarProps) {
  return <BLabBottomBar {...props} className={consumerClassName(className)} />;
}

export function ConsumerSegmentedControl<T>({
  className,
  ...props
}: BLabSegmentedControlProps<T>) {
  return <BLabSegmentedControl {...props} className={consumerClassName(className)} />;
}
