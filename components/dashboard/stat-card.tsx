import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function StatCard({ label, value, icon: Icon, detail }: { label: string; value: string; icon: LucideIcon; detail: string }) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between gap-4 p-5">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-bold">{value}</p>
          <p className="mt-2 text-xs text-cyan-100">{detail}</p>
        </div>
        <span className="flex size-11 items-center justify-center rounded-md bg-white/10">
          <Icon className="size-5 text-cyan-200" />
        </span>
      </CardContent>
    </Card>
  );
}
