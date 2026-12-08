"use client";
import dynamic from "next/dynamic";
const App = dynamic(() => import("../App"), { ssr: false });
export default function Preview() {
  if (process.env.NODE_ENV !== "development") return <main>Customer portal backend integration required.</main>;
  return <App />;
}
