import React from "react";
import { useLocation } from "react-router-dom";
export default function Thanks() {
  const { state } = useLocation();
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">Thanks — Submission complete</h2>
      <pre className="mt-4">{JSON.stringify(state?.result, null, 2)}</pre>
    </div>
  );
}
