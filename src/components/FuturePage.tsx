import { Link } from "@tanstack/react-router";
import { ArrowLeft, Clock3 } from "lucide-react";
import { Shell, PageHead } from "@/components/Shell";
import { Button } from "@/components/ui/button";

export function FuturePage({
  title,
  category,
  items,
}: {
  title: string;
  category: string;
  items: string[];
}) {
  return (
    <Shell>
      <PageHead eyebrow={category} title={title} />
      <section className="border-y border-line py-10">
        <div className="flex items-center gap-3 text-terracotta">
          <Clock3 className="size-5" />
          <span className="font-semibold">Em breve · Ainda não disponível</span>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="border-l-2 border-line pl-4 text-ink/60">
              {item}
            </li>
          ))}
        </ul>
        <Button asChild className="mt-8">
          <Link to="/aprender">
            <ArrowLeft />
            Continuar a aprender
          </Link>
        </Button>
      </section>
    </Shell>
  );
}
