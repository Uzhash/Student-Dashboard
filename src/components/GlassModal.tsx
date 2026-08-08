"use client";

import * as React from "react";

export default function GlassModal(props: {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!props.open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={props.onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-2xl rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 p-5">
          <div>
            <div className="text-base font-semibold text-white">{props.title}</div>
            {props.description ? (
              <div className="mt-1 text-sm text-zinc-300">{props.description}</div>
            ) : null}
          </div>
          <button
            type="button"
            onClick={props.onClose}
            className="rounded-xl px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white ring-1 ring-transparent hover:ring-white/10"
          >
            ✕
          </button>
        </div>
        <div className="p-5">{props.children}</div>
      </div>
    </div>
  );
}

