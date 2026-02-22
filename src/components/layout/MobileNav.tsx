"use client";

import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function MobileNav({ links }: { links: { name: string; href: string }[] }) {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] border-l-border bg-background">
                <SheetHeader className="text-left mb-8 mt-4">
                    <SheetTitle className="flex items-center gap-2">
                        <span className="text-2xl">🎬</span>
                        <span className="text-2xl font-black tracking-tighter gradient-text">TamilFlix</span>
                    </SheetTitle>
                    <SheetDescription className="sr-only">
                        Mobile navigation menu
                    </SheetDescription>
                </SheetHeader>

                <div className="flex flex-col space-y-3">
                    {links.map((link) => (
                        <Button
                            key={link.name}
                            variant={pathname === link.href ? "secondary" : "ghost"}
                            asChild
                            className={cn(
                                "justify-start text-lg h-12 w-full",
                                pathname === link.href ? "text-primary font-bold bg-primary/10" : "text-muted-foreground"
                            )}
                            onClick={() => setOpen(false)}
                        >
                            <Link href={link.href}>{link.name}</Link>
                        </Button>
                    ))}
                </div>
            </SheetContent>
        </Sheet>
    );
}
