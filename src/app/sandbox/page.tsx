import SandboxBench from "@/components/SandboxBench";
import { visibleTemplates } from "@/lib/store";

export default function SandboxPage() {
  const templates = visibleTemplates().filter((item) => item.visibility === "public");
  return (
    <article className="stack">
      <h1>Песочница</h1>
      <p>Подставьте значения переменных и посмотрите, как собранный промпт читается с подсветкой.</p>
      <SandboxBench templates={templates} />
    </article>
  );
}
