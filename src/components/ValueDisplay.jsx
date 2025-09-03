import React, { useRef, useEffect } from "react";

function ValueDisplay({ value }) {
  const prevRef = useRef();

  useEffect(() => {
    prevRef.current = value;
  }, [value]);

  return (
    <div>
      <p><strong>Current:</strong> {value || "—"}</p>
      <p><strong>Previous:</strong> {prevRef.current ?? "—"}</p>
    </div>
      );
}

export default ValueDisplay;    