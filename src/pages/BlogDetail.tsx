import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Calendar, User, ArrowLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string | null;
  image: string | null;
  author: string;
  created_at: string;
}

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle()
      .then(({ data }) => {
        setPost(data);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return <div className="min-h-screen pt-16 flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>;
  if (!post) return (
    <div className="min-h-screen pt-16 flex flex-col items-center justify-center gap-4">
      <h2 className="text-2xl font-bold font-serif">পোস্ট পাওয়া যায়নি</h2>
      <Link to="/blog"><Button variant="outline">ব্লগে ফিরে যান</Button></Link>
    </div>
  );

  return (
    <div className="min-h-screen pt-16">
      {post.image && (
        <div className="h-64 md:h-96 overflow-hidden">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}
      <article className="py-12 px-4">
        <div className="container mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="h-4 w-4" /> ব্লগে ফিরে যান
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold font-serif mb-4">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
            <span className="flex items-center gap-1"><User className="h-4 w-4" /> {post.author}</span>
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {new Date(post.created_at).toLocaleDateString("bn-BD")}</span>
          </div>
          <div className="prose prose-lg max-w-none">
            {post.content?.split("\n").map((p, i) => (
              <p key={i} className="text-foreground/80 mb-4">{p}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

export default BlogDetail;
