"use client";

import * as React from "react";

export default function ConfirmDialog(props: {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void | Promise<void>;
  onClose: () => void;
}) {
  const [busy, setBusy] = React.useState(false);

  React.useEffect(() => {
    if (!props.open) {
      // avoid calling setState in the effect path that can cause cascading renders
      queueMicrotask(() => setBusy(false));
    }
  }, [props.open]);



  if (!props.open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={props.onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl">
        <div className="border-b border-white/10 p-5">
          <div className="text-base font-semibold text-white">{props.title}</div>
          {props.description ? (
            <div className="mt-1 text-sm text-zinc-300">{props.description}</div>
          ) : null}
        </div>

        <div className="flex flex-col gap-2 p-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={props.onClose}
            className="rounded-xl px-4 py-2 text-sm text-zinc-200 hover:bg-white/5 ring-1 ring-transparent hover:ring-white/10"
            disabled={busy}
          >
            {props.cancelLabel ?? "Cancel"}
          </button>
          <button
            type="button"
            onClick={async () => {
              setBusy(true);
              try {
                await props.onConfirm();
                props.onClose();
              } finally {
                setBusy(false);
              }
            }}
            className={
              props.danger
                ? "rounded-xl px-4 py-2 text-sm font-medium text-white bg-rose-500/20 hover:bg-rose-500/30 ring-1 ring-rose-500/30"
                : "rounded-xl px-4 py-2 text-sm font-medium text-white bg-white/10 hover:bg-white/15 ring-1 ring-white/15"
            }
            disabled={busy}
          >
            {busy ? "Working..." : props.confirmLabel ?? "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}

