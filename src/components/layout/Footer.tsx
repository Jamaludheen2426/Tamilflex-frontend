import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
    return (
        <footer className="bg-[#060100] border-t border-gray-800/50 pt-16 pb-8 mt-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">

                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4 group">
                            <span className="text-2xl transition-transform group-hover:scale-110">🎬</span>
                            <span className="text-2xl font-black tracking-tighter gradient-text">
                                TamilFlix
                            </span>
                        </Link>
                        <p className="text-muted-foreground text-sm md:text-base max-w-sm mb-6 leading-relaxed">
                            Your premium destination for discovering and tracking the best Tamil movies. Experience cinematic brilliance tailored to you.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-foreground font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link href="/" className="text-muted-foreground hover:text-primary transition text-sm">Home</Link></li>
                            <li><Link href="/search" className="text-muted-foreground hover:text-primary transition text-sm">Movies</Link></li>
                            <li><Link href="/category/Action" className="text-muted-foreground hover:text-primary transition text-sm">Categories</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-foreground font-bold mb-4">Legal</h4>
                        <ul className="space-y-3">
                            <li><Link href="#" className="text-muted-foreground hover:text-primary transition text-sm">Terms of Service</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary transition text-sm">Privacy Policy</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary transition text-sm">DMCA</Link></li>
                        </ul>
                    </div>
                </div>

                <Separator className="mb-8" />

                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-muted-foreground text-sm">
                        © {new Date().getFullYear()} TamilFlix. All rights reserved.
                    </p>
                    <div className="bg-destructive/10 border border-destructive/20 px-4 py-2 rounded-full">
                        <p className="text-destructive text-xs font-semibold uppercase tracking-wider">
                            ⚠️ For Educational Purpose Only
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
