import { Helmet } from "react-helmet";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ChevronLeft, Calendar, User, Tag, Facebook, Twitter, Linkedin } from "lucide-react";
import { useEffect } from "react";

// This would typically come from an API or database
const getBlogPostBySlug = (slug: string) => {
  const allPosts = [
    {
      id: "1",
      title: "10 SEO Strategies That Actually Work in 2025",
      summary: "Discover which SEO strategies are delivering real results in today's search environment and which outdated tactics to avoid.",
      date: "March 28, 2025",
      author: "Emma Rodriguez",
      category: "SEO Strategy",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      slug: "seo-strategies-2025",
      content: `
        <p class="lead">In today's rapidly evolving digital landscape, SEO strategies must constantly adapt to remain effective. What worked a few years ago might not only be ineffective today but could actually harm your search rankings.</p>
        
        <p>This comprehensive guide explores ten proven SEO strategies that continue to deliver results in 2025, helping businesses navigate the increasingly complex world of search engine optimization.</p>
        
        <h2>1. Optimize for Search Intent, Not Just Keywords</h2>
        
        <p>Understanding the "why" behind a search has become far more important than simply targeting high-volume keywords. Google's algorithms now evaluate content based on how well it addresses the searcher's intent, categorizing searches into four main types:</p>
        
        <ul>
          <li><strong>Informational</strong> - Searches looking for information (e.g., "how does SEO work")</li>
          <li><strong>Navigational</strong> - Searches looking for a specific website (e.g., "facebook login")</li>
          <li><strong>Commercial</strong> - Searches researching products before purchase (e.g., "best SEO tools")</li>
          <li><strong>Transactional</strong> - Searches with intent to purchase (e.g., "buy SEO software")</li>
        </ul>
        
        <p>For effective optimization in 2025, analyze the current top-ranking pages for your target keywords to understand what intent Google associates with those terms. Then ensure your content thoroughly addresses that specific intent better than competing content.</p>
        
        <h2>2. Focus on E-E-A-T Signals</h2>
        
        <p>Google's Quality Rater Guidelines emphasize Experience, Expertise, Authoritativeness, and Trustworthiness (E-E-A-T) as key indicators of high-quality content. To improve your E-E-A-T signals:</p>
        
        <ul>
          <li>Display credentials of content creators prominently</li>
          <li>Showcase first-hand experience with the topic</li>
          <li>Include author bios with relevant qualifications</li>
          <li>Cite reliable sources and research</li>
          <li>Keep content updated regularly</li>
          <li>Implement secure browsing (HTTPS)</li>
          <li>Make contact information easily accessible</li>
          <li>Display trust badges and testimonials</li>
        </ul>
        
        <h2>3. Implement Comprehensive Technical SEO</h2>
        
        <p>While content quality remains paramount, technical foundation issues can prevent even exceptional content from ranking well. Key technical SEO areas to address include:</p>
        
        <ul>
          <li>Mobile optimization (now the primary index for Google)</li>
          <li>Site speed optimization (Core Web Vitals)</li>
          <li>Proper indexation management (robots.txt, meta robots)</li>
          <li>Schema markup implementation</li>
          <li>JavaScript rendering optimization</li>
          <li>XML sitemap maintenance</li>
          <li>Canonical tag implementation</li>
        </ul>
        
        <p>Regular technical audits should be part of your SEO maintenance routine to identify and address new issues as they emerge.</p>
        
        <h2>4. Create Content Clusters Around Key Topics</h2>
        
        <p>Rather than creating isolated content pieces, develop comprehensive content clusters that demonstrate depth and authority on specific topics. This strategy involves:</p>
        
        <ul>
          <li>Creating a pillar page that broadly covers a main topic</li>
          <li>Developing multiple related pages that explore subtopics in depth</li>
          <li>Interlinking these pages in a hub-and-spoke model</li>
        </ul>
        
        <p>This approach not only improves user experience but signals to search engines that your site has comprehensive coverage of the subject matter, enhancing your authority signals.</p>
        
        <h2>5. Optimize for Voice Search</h2>
        
        <p>As voice assistants become increasingly integrated into daily life, optimizing for voice search has moved from experimental to essential. Voice search queries typically:</p>
        
        <ul>
          <li>Use natural, conversational language</li>
          <li>Are longer than text searches (usually in question format)</li>
          <li>Often seek specific, direct answers</li>
        </ul>
        
        <p>To optimize for voice search, incorporate FAQ sections with conversational questions and concise answers, focus on featured snippet optimization, and ensure your local SEO is strong for "near me" queries.</p>
        
        <h2>6. Leverage AI for Content Enhancement (Not Replacement)</h2>
        
        <p>AI tools have transformed content creation processes, but the most successful strategy is using AI to enhance human-created content rather than replace it entirely. Effective AI implementation includes:</p>
        
        <ul>
          <li>Using AI for preliminary research and data analysis</li>
          <li>Employing AI tools to identify content gaps in existing materials</li>
          <li>Leveraging AI for content optimization and readability improvements</li>
          <li>Using AI-powered tools to scale personalization</li>
        </ul>
        
        <p>Remember that Google's helpful content system specifically targets content that appears to be primarily AI-generated with little human oversight or added value.</p>
        
        <h2>7. Prioritize User Experience Signals</h2>
        
        <p>Search engines increasingly use actual user behavior as ranking signals. Key metrics to focus on include:</p>
        
        <ul>
          <li>Click-through rate (CTR) from search results</li>
          <li>Bounce rate and time on page</li>
          <li>Page loading speed and interactivity</li>
          <li>Mobile usability</li>
          <li>Safe browsing experience</li>
        </ul>
        
        <p>Improving these factors not only helps with rankings but naturally increases conversions, creating a virtuous cycle of improvement.</p>
        
        <h2>8. Build High-Quality Backlinks Through Value Creation</h2>
        
        <p>Link building remains fundamental to SEO, but the focus has shifted entirely to quality over quantity. Successful link building in 2025 centers on:</p>
        
        <ul>
          <li>Creating genuinely linkable assets (original research, comprehensive guides, unique tools)</li>
          <li>Developing industry partnerships for natural link opportunities</li>
          <li>Guest posting only on highly relevant, authoritative sites</li>
          <li>Digital PR campaigns that earn media coverage</li>
        </ul>
        
        <p>Avoid any mass link building tactics or paid link schemes, as these violate Google's guidelines and can trigger penalties.</p>
        
        <h2>9. Implement Entity SEO</h2>
        
        <p>Google's Knowledge Graph and entity-based search have transformed how search engines understand content. Entity SEO involves:</p>
        
        <ul>
          <li>Implementing structured data markup to clearly identify entities</li>
          <li>Creating and optimizing Google Business Profiles</li>
          <li>Establishing entity connections through strategic linking</li>
          <li>Building brand mentions across the web</li>
        </ul>
        
        <p>This approach helps search engines understand not just what keywords your content contains, but what it's actually about and how it relates to other entities.</p>
        
        <h2>10. Adapt to Visual Search Growth</h2>
        
        <p>With tools like Google Lens and Pinterest Lens gaining popularity, visual search optimization has become increasingly important. Key strategies include:</p>
        
        <ul>
          <li>Using high-quality, original images</li>
          <li>Implementing comprehensive image SEO (file names, alt text, captions)</li>
          <li>Adding schema markup for images</li>
          <li>Creating visual content that stands out and serves user needs</li>
        </ul>
        
        <p>Sites that adapt to visual search early often find significant traffic opportunities from this growing search behavior.</p>
        
        <h2>Conclusion</h2>
        
        <p>The most successful SEO approach in 2025 combines these strategies within a comprehensive framework that prioritizes genuine user value. By focusing on addressing real user needs with high-quality, technically sound content delivered through an excellent user experience, websites can build sustainable search visibility that transcends algorithm updates.</p>
        
        <p>Remember that SEO success is increasingly tied to overall business value creation rather than specific technical tricks or tactics. The sites that will dominate search results going forward are those that truly deserve to rank because they provide the best answers and solutions for their target audience.</p>
      `
    },
    {
      id: "2",
      title: "How Voice Search is Changing SEO Forever",
      summary: "With voice search becoming increasingly popular, learn how to optimize your content for this growing trend.",
      date: "March 15, 2025",
      author: "Michael Chang",
      category: "Voice Search",
      imageUrl: "https://images.unsplash.com/photo-1556155092-490a1ba16284?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      slug: "voice-search-impact",
      content: `<p class="lead">Voice search is no longer just a convenient feature—it's becoming the preferred way many users interact with search engines. As smart speakers, virtual assistants, and voice-enabled devices continue to proliferate, businesses need to adapt their SEO strategies accordingly.</p><p>This article explores how voice search is fundamentally changing SEO and provides actionable strategies to ensure your content remains discoverable in this new landscape.</p>`
    },
    {
      id: "3",
      title: "The Ultimate Guide to Local SEO for Small Businesses",
      summary: "A comprehensive guide to help small businesses dominate local search results and attract more customers from their area.",
      date: "March 5, 2025",
      author: "Sarah Johnson",
      category: "Local SEO",
      imageUrl: "https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      slug: "local-seo-guide",
      content: `<p class="lead">For small businesses, local SEO isn't just important—it's essential. With 46% of all Google searches having local intent, properly optimizing your business for local search can be the difference between thriving and merely surviving.</p><p>This comprehensive guide walks small business owners through every aspect of local SEO, from Google Business Profile optimization to local link building, review management, and more.</p>`
    },
    {
      id: "4",
      title: "AI-Powered SEO Tools You Should Be Using Today",
      summary: "Explore how artificial intelligence is transforming SEO and which AI tools can give you a competitive edge.",
      date: "February 22, 2025",
      author: "David Wilson",
      category: "SEO Tools",
      imageUrl: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      slug: "ai-seo-tools",
      content: `<p class="lead">Artificial intelligence has already revolutionized many industries, and SEO is no exception. AI-powered tools are now capable of analyzing vast datasets, identifying patterns, and making predictions in ways that would be impossible for human SEO specialists working alone.</p><p>This article reviews the most innovative AI SEO tools available today, explaining how they function and demonstrating how they can enhance your search marketing efforts.</p>`
    },
    {
      id: "5",
      title: "How to Create SEO-Friendly Content That Converts",
      summary: "Learn the balance between writing for search engines and creating content that actually converts visitors into customers.",
      date: "February 10, 2025",
      author: "Jennifer Lee",
      category: "Content Strategy",
      imageUrl: "https://images.unsplash.com/photo-1455849318743-b2233052fcff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      slug: "seo-content-that-converts",
      content: `<p class="lead">The holy grail of digital marketing is content that both ranks well in search results and effectively converts visitors into leads or customers. Too often, these goals are seen as separate or even contradictory—but they don't have to be.</p><p>This article breaks down the essential components of creating content that satisfies both search engines and human readers, setting the stage for improved rankings and higher conversion rates.</p>`
    },
    {
      id: "6",
      title: "The Impact of Page Speed on SEO Rankings",
      summary: "Discover why page speed matters more than ever for SEO and how to optimize your website for faster loading times.",
      date: "January 25, 2025",
      author: "Robert Garcia",
      category: "Technical SEO",
      imageUrl: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      slug: "page-speed-seo-impact",
      content: `<p class="lead">In an era of decreasing attention spans and increasing competition, page speed has become a critical factor in both user experience and search engine rankings. Google has explicitly confirmed that page speed is a ranking factor for both desktop and mobile searches.</p><p>This article examines the relationship between page speed and SEO performance, offering practical techniques to optimize loading times without sacrificing content quality or functionality.</p>`
    }
  ];
  
  return allPosts.find(post => post.slug === slug);
};

const BlogPost = () => {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug;
  const post = slug ? getBlogPostBySlug(slug) : null;
  
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  if (!post) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Blog Post Not Found</h1>
        <p className="mb-6">Sorry, the blog post you're looking for doesn't exist or has been moved.</p>
        <Link href="/blog">
          <Button variant="default" className="bg-green-dark hover:bg-green-darker">
            Return to Blog
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} | ChimpanSEO Blog</title>
        <meta name="description" content={post.summary} />
        <meta name="keywords" content={`SEO, ${post.category.toLowerCase()}, search engine optimization, ${post.title.toLowerCase()}`} />
        <link rel="canonical" href={`https://chimpanseo.com/blog/${post.slug}`} />
        <meta property="og:title" content={`${post.title} | ChimpanSEO Blog`} />
        <meta property="og:description" content={post.summary} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://chimpanseo.com/blog/${post.slug}`} />
        <meta property="og:image" content={post.imageUrl} />
        <meta property="article:published_time" content={new Date(post.date).toISOString()} />
        <meta property="article:author" content={post.author} />
        <meta property="article:section" content={post.category} />
      </Helmet>

      <div className="bg-neutral-offWhite py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link href="/blog" className="inline-flex items-center text-green-dark hover:text-green-darker mb-6 transition duration-300">
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back to all articles
            </Link>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-black mb-6">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center text-text-gray mb-8">
              <div className="flex items-center mr-6 mb-2">
                <Calendar className="w-4 h-4 mr-2" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center mr-6 mb-2">
                <User className="w-4 h-4 mr-2" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center mb-2">
                <Tag className="w-4 h-4 mr-2" />
                <span className="bg-green-light/30 text-green-dark px-2 py-1 rounded-full text-sm">
                  {post.category}
                </span>
              </div>
            </div>
            
            <div className="rounded-xl overflow-hidden mb-10 shadow-lg">
              <img 
                src={post.imageUrl} 
                alt={post.title} 
                className="w-full h-64 md:h-96 object-cover"
              />
            </div>
            
            <div className="bg-white rounded-xl p-6 md:p-10 shadow-sm mb-8">
              <div 
                className="prose prose-lg max-w-none prose-headings:text-text-black prose-headings:font-bold prose-p:text-text-gray prose-a:text-green-dark prose-a:font-medium prose-a:no-underline hover:prose-a:text-green-darker hover:prose-a:underline prose-li:text-text-gray prose-strong:text-text-black"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-4">Share this article</h3>
              <div className="flex space-x-3">
                <Button variant="outline" size="icon" className="rounded-full w-10 h-10">
                  <Facebook className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full w-10 h-10">
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full w-10 h-10">
                  <Linkedin className="w-5 h-5" />
                </Button>
              </div>
              
              <Separator className="my-6" />
              
              <div>
                <h3 className="text-xl font-bold mb-4">About the author</h3>
                <div className="flex items-start">
                  <div className="w-16 h-16 rounded-full overflow-hidden mr-4 flex-shrink-0">
                    <img 
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(post.author)}&background=7dbe00&color=fff`} 
                      alt={post.author} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{post.author}</h4>
                    <p className="text-text-gray mb-2">SEO Specialist at ChimpanSEO</p>
                    <p className="text-text-gray text-sm">
                      An experienced digital marketer specializing in search engine optimization and content strategy. 
                      Dedicated to helping businesses improve their online presence and achieve sustainable growth through 
                      data-driven SEO strategies.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogPost;