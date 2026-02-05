import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';

export function useMDXComponents(components: MDXComponents): MDXComponents {
    return {
        h1: ({ children }) => (
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-foreground animate-in fade-in slide-in-from-bottom-4 duration-1000">
                {children}
            </h1>
        ),
        h2: ({ children }) => (
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6 mt-12 text-foreground">
                {children}
            </h2>
        ),
        h3: ({ children }) => (
            <h3 className="text-xl font-bold tracking-tight mb-4 mt-8 text-foreground">
                {children}
            </h3>
        ),
        p: ({ children }) => (
            <p className="text-foreground/70 leading-relaxed mb-6">
                {children}
            </p>
        ),
        a: ({ href, children }) => {
            const isInternal = href?.startsWith('/');
            if (isInternal) {
                return (
                    <Link href={href} className="text-accent hover:underline decoration-accent/30 underline-offset-4 transition-all">
                        {children}
                    </Link>
                );
            }
            return (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline decoration-accent/30 underline-offset-4 transition-all"
                >
                    {children}
                </a>
            );
        },
        ul: ({ children }) => (
            <ul className="list-none space-y-3 mb-8">
                {children}
            </ul>
        ),
        li: ({ children }) => (
            <li className="flex gap-3 text-foreground/70 leading-relaxed">
                <span className="text-accent mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent" />
                <div>{children}</div>
            </li>
        ),
        blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-accent/30 pl-6 italic text-foreground/60 mb-8 bg-foreground/5 p-6 rounded-r-2xl">
                {children}
            </blockquote>
        ),
        strong: ({ children }) => (
            <strong className="text-foreground font-bold italic">
                {children}
            </strong>
        ),
        ...components,
    };
}
