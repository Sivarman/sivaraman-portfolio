import Image from "next/image";
import { cn } from "@/lib/utils";

export function AvatarPlaceholder({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-slate-900",
        className
      )}
    >
      <Image
        src="/profile.jpg"
        alt="Portrait of Sivaraman G"
        fill
        sizes="(min-width: 400px) 384px, 100vw"
        className="object-cover object-[center_25%] transition-transform duration-500 hover:scale-105"
      />
    </div>
  );
}
