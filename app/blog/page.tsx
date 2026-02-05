
import { blogPosts } from "@/data/blog";
import BlogCard from "@/components/BlogCard";

export default function BlogPage() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
            ))}
        </div>
    );
}
