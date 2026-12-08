"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => {
        void fetch("/api/session", { method: "DELETE" }).then(() => {
          router.push("/");
          router.refresh();
        });
      }}
    >
      Выйти
    </button>
  );
}
