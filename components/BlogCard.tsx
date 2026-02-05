
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { BlogPost } from '@/data/blog';

export default function BlogCard({ post }: { post: BlogPost }) {
    return (
        <Link
            href={`/blog/${post.slug}`}
            className="group block p-8 rounded-[2rem] border border-border bg-card/50 hover:bg-card hover:border-accent/30 transition-all duration-500 backdrop-blur-3xl"
        >
            <div className="flex flex-col gap-4">
                <p className="text-sm font-medium text-accent uppercase tracking-widest">{post.date}</p>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground group-hover:text-accent transition-colors duration-300 tracking-tight">
                    {post.title}
                </h3>
                <p className="text-foreground/60 leading-relaxed text-lg line-clamp-2">
                    {post.description}
                </p>
                <div className="flex items-center gap-2 text-foreground/40 group-hover:text-foreground transition-colors pt-4 font-medium">
                    <span>Read more</span>
                    <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
        </Link>
    );
}
