"use client";

import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowLeft, ShieldAlert } from "lucide-react";

export default function ReportPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-950 px-6">
      <div className="w-full max-w-lg rounded-2xl border border-red-500/20 bg-gray-900 p-8 text-center shadow-2xl">

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
          <ShieldAlert className="h-8 w-8 text-red-500" />
        </div>

        <h1 className="mb-3 text-2xl font-bold text-white">
          Software Access Restricted
        </h1>

        <div className="mb-6 flex items-center justify-center gap-2 text-red-400">
          <AlertTriangle className="h-4 w-4" />
          <span className="text-sm font-medium">Reported Software</span>
        </div>

        <p className="mb-4 leading-7 text-gray-300">
          This software has been reported due to an unresolved developer
          payment issue. Access has been temporarily restricted
          until the matter is resolved.
        </p>

        <p className="mb-8 text-sm text-gray-500">
          Please contact the responsible administrator for further
          information.
        </p>

        <button
          onClick={() => router.back()}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-gray-900 transition hover:bg-gray-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Go Back
        </button>

      </div>
    </main>
  );
}