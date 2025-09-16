import { Helmet } from "react-helmet";
import { useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";

interface BlogPost {
  id: string;
  title: string;
  summary: string;
  date: string;
  author: string;
  category: string;
  imageUrl: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "10 SEO Strategies That Actually Work in 2025",
    summary: "Discover which SEO strategies are delivering real results in today's search environment and which outdated tactics to avoid.",
    date: "March 28, 2025",
    author: "Emma Rodriguez",
    category: "SEO Strategy",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    slug: "seo-strategies-2025"
  },
  {
    id: "2",
    title: "How Voice Search is Changing SEO Forever",
    summary: "With voice search becoming increasingly popular, learn how to optimize your content for this growing trend.",
    date: "March 15, 2025",
    author: "Michael Chang",
    category: "Voice Search",
    imageUrl: "https://images.unsplash.com/photo-1556155092-490a1ba16284?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    slug: "voice-search-impact"
  },
  {
    id: "3",
    title: "The Ultimate Guide to Local SEO for Small Businesses",
    summary: "A comprehensive guide to help small businesses dominate local search results and attract more customers from their area.",
    date: "March 5, 2025",
    author: "Sarah Johnson",
    category: "Local SEO",
    imageUrl: "https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    slug: "local-seo-guide"
  },
  {
    id: "4",
    title: "AI-Powered SEO Tools You Should Be Using Today",
    summary: "Explore how artificial intelligence is transforming SEO and which AI tools can give you a competitive edge.",
    date: "February 22, 2025",
    author: "David Wilson",
    category: "SEO Tools",
    imageUrl: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    slug: "ai-seo-tools"
  },
  {
    id: "5",
    title: "How to Create SEO-Friendly Content That Converts",
    summary: "Learn the balance between writing for search engines and creating content that actually converts visitors into customers.",
    date: "February 10, 2025",
    author: "Jennifer Lee",
    category: "Content Strategy",
    imageUrl: "https://images.unsplash.com/photo-1455849318743-b2233052fcff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    slug: "seo-content-that-converts"
  },
  {
    id: "6",
    title: "The Impact of Page Speed on SEO Rankings",
    summary: "Discover why page speed matters more than ever for SEO and how to optimize your website for faster loading times.",
    date: "January 25, 2025",
    author: "Robert Garcia",
    category: "Technical SEO",
    imageUrl: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    slug: "page-speed-seo-impact"
  }
];

const BlogPost = ({ post }: { post: BlogPost }) => {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg h-full flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={post.imageUrl} 
          alt={post.title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute top-0 right-0 bg-green-dark text-white px-3 py-1 text-sm font-medium">
          {post.category}
        </div>
      </div>
      <CardContent className="p-5 flex flex-col flex-grow">
        <div className="text-sm text-neutral-gray mb-2">
          {post.date} • {post.author}
        </div>
        <h3 className="text-xl font-bold mb-2 text-text-black hover:text-green-dark transition-colors duration-300">
          {post.title}
        </h3>
        <p className="text-text-gray mb-4 flex-grow">
          {post.summary}
        </p>
        <div className="mt-auto">
          <Link href={`/blog/${post.slug}`}>
            <Button 
              variant="outline" 
              className="mt-2 border-green-dark text-green-dark hover:bg-green-light hover:text-green-darker transition-all duration-300"
            >
              Read More
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

const Blog = () => {
  const blogTopRef = useRef<HTMLDivElement>(null);
  const [location] = useLocation();
  
  useEffect(() => {
    // Check if there's a hash in the URL
    if (location.includes('#blog-top') && blogTopRef.current) {
      // Scroll to the blog-top element
      blogTopRef.current.scrollIntoView({ behavior: 'smooth' });
    } else {
      // If no hash, scroll to top of page
      window.scrollTo(0, 0);
    }
  }, [location]);
  
  return (
    <>
      <Helmet>
        <title>Blog | ChimpanSEO - Expert SEO Insights & Strategies</title>
        <meta name="description" content="Stay updated with the latest SEO trends, strategies, and insights from our expert team at ChimpanSEO. Practical advice for businesses of all sizes." />
        <meta name="keywords" content="SEO blog, search engine optimization blog, SEO tips, SEO strategies, digital marketing blog" />
        <link rel="canonical" href="https://chimpanseo.com/blog" />
        <meta property="og:title" content="ChimpanSEO Blog - Expert SEO Insights & Strategies" />
        <meta property="og:description" content="Stay updated with the latest SEO trends, strategies, and insights from our expert team at ChimpanSEO. Practical advice for businesses of all sizes." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://chimpanseo.com/blog" />
      </Helmet>

      <section id="blog-top" ref={blogTopRef} className="py-16 bg-neutral-offWhite">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-text-black mb-4">SEO Insights & Strategies</h1>
            <p className="text-xl text-text-gray max-w-3xl mx-auto">
              Stay updated with the latest trends, techniques and best practices in the world of search engine optimization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map(post => (
              <BlogPost key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-green-light to-green-dark rounded-xl p-8 md:p-12 shadow-lg">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0 md:mr-6">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Subscribe to Our Newsletter
                </h2>
                <p className="text-white/90 mb-4 max-w-xl">
                  Get the latest SEO tips, strategies, and insights delivered straight to your inbox, twice a month.
                </p>
              </div>
              <div className="w-full md:w-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="px-4 py-3 rounded-lg text-text-gray focus:outline-none focus:ring-2 focus:ring-green-dark w-full sm:w-64"
                  />
                  <Button 
                    className="bg-white text-green-dark hover:bg-neutral-100 font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-md"
                  >
                    Subscribe
                  </Button>
                </div>
                <p className="text-white/70 text-sm mt-2">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;