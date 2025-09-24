"use client";
import React, { useState } from "react";

export default function JsonViewer() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [copiedKey, setCopiedKey] = useState(null);

  const handlePaste = (e) => {
    e.preventDefault();
    try {
      const text = e.clipboardData.getData("text");
      const parsed = JSON.parse(text);
      setData(parsed);
      setError("");
    } catch (err) {
      setError("❌ Invalid JSON format. Please paste valid JSON.");
    }
  };

  const handleCopy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1200);
    } catch {
      // ignore
    }
  };

  return (
    <div
      onPaste={handlePaste}
      className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex flex-col items-center p-6 font-poppins"
    >
      <h1 className="text-3xl font-extrabold text-blue-700 mb-6 drop-shadow">
        JSON Paste Viewer
      </h1>

      {!data && (
        <div className="w-full max-w-2xl border-2 border-blue-300 rounded-2xl p-8 text-center text-blue-800 bg-white shadow-xl flex flex-col items-center space-y-6">
          <p className="text-xl font-medium">
            📋 <span className="font-semibold text-blue-700">Paste</span> your
            JSON here
          </p>
          <div className="w-full h-40 border-2 border-dashed border-blue-200 rounded-xl flex items-center justify-center bg-blue-50 text-blue-400 text-lg font-semibold">
            Press{" "}
            <span className="mx-1 px-2 py-1 bg-blue-100 rounded text-blue-700 font-bold">
              Ctrl+V
            </span>{" "}
            or{" "}
            <span className="mx-1 px-2 py-1 bg-blue-100 rounded text-blue-700 font-bold">
              Cmd+V
            </span>{" "}
            to paste JSON
          </div>
          {error && <p className="text-red-500 mt-3">{error}</p>}
        </div>
      )}

      {data && (
        <div className="w-full max-w-[66rem] bg-white shadow-2xl rounded-2xl p-8 space-y-10 mt-8 border border-blue-100">
          {/* Top Metadata */}
          <div className="w-full">
            <h2 className="text-xl font-bold text-blue-700 mb-4 border-b border-blue-100 pb-2">
              Metadata
            </h2>
            <div className="divide-y divide-blue-100">
              {Object.entries(data).map(([key, value]) => {
                if (key !== "prompts" && typeof value !== "object") {
                  const isLink =
                    typeof value === "string" &&
                    (value.startsWith("http://") ||
                      value.startsWith("https://"));
                  const isHfiId = key === "hfi_id";
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between py-3 px-2 hover:bg-blue-50 transition"
                    >
                      <div className="w-[27%] text-left font-semibold text-blue-900 capitalize tracking-wide">
                        {key.replace(/_/g, " ")}
                      </div>
                      <div className="w-[73%] flex items-center justify-end gap-2">
                        {isLink ? (
                          <>
                            <a
                              href={value}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 underline break-all hover:text-blue-800 transition"
                            >
                              {value}
                            </a>
                            <button
                              onClick={() => handleCopy(value, key)}
                              className="ml-2 px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-xs"
                              title="Copy link"
                            >
                              {copiedKey === key ? "Copied!" : "Copy"}
                            </button>
                          </>
                        ) : (
                          <>
                            <span className="break-all text-blue-900">
                              {String(value)}
                            </span>
                            {(isHfiId || key.toLowerCase().includes("id")) && (
                              <button
                                onClick={() => handleCopy(value, key)}
                                className="ml-2 px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-xs"
                                title="Copy ID"
                              >
                                {copiedKey === key ? "Copied!" : "Copy"}
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>

          {/* Prompts Section */}
          {Array.isArray(data.prompts) && (
            <div>
              <h2 className="text-xl font-bold text-blue-700 mb-4 border-b border-blue-100 pb-2">
                Prompts
              </h2>
              <div className="flex flex-col gap-6">
                {data.prompts.map((prompt, idx) => (
                  <div
                    key={idx}
                    className="border border-blue-100 rounded-xl p-0 bg-gradient-to-br from-blue-50 to-white shadow hover:shadow-lg transition"
                  >
                    {Object.entries(prompt).map(([k, v]) => {
                      const isLink =
                        typeof v === "string" &&
                        (v.startsWith("http://") || v.startsWith("https://"));
                      const isHfiId = k === "hfi_id";
                      return (
                        <div
                          key={k}
                          className="flex items-center py-4 px-6 border-b last:border-b-0 border-blue-100"
                        >
                          <span className="w-[27%] font-semibold text-blue-900 capitalize tracking-wide text-base">
                            {k.replace(/_/g, " ")}
                          </span>
                          <span className="w-[73%] flex items-center gap-3 justify-end">
                            {isLink ? (
                              <>
                                <a
                                  href={v}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 underline break-all hover:text-blue-800 transition text-base"
                                >
                                  {v}
                                </a>
                                <button
                                  onClick={() => handleCopy(v, `${idx}-${k}`)}
                                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-xs"
                                  title="Copy link"
                                >
                                  {copiedKey === `${idx}-${k}`
                                    ? "Copied!"
                                    : "Copy"}
                                </button>
                              </>
                            ) : (
                              <>
                                <span className="break-all text-blue-900 text-base">
                                  {String(v)}
                                </span>
                                {(isHfiId ||
                                  k.toLowerCase().includes("id")) && (
                                  <button
                                    onClick={() => handleCopy(v, `${idx}-${k}`)}
                                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-xs"
                                    title="Copy ID"
                                  >
                                    {copiedKey === `${idx}-${k}`
                                      ? "Copied!"
                                      : "Copy"}
                                  </button>
                                )}
                              </>
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
