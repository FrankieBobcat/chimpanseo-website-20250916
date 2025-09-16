import { Helmet } from "react-helmet";
import { useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { Users, Award, BarChart, Target, Heart, Lightbulb } from "lucide-react";

const About = () => {
  const aboutTopRef = useRef<HTMLDivElement>(null);
  const [location] = useLocation();

  // Scroll to top when navigating to this page
  useEffect(() => {
    if (location === "/about" || location.includes("#about-top")) {
      aboutTopRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  return (
    <>
      <Helmet>
        <title>About ChimpanSEO - Our Story, Mission and Team</title>
        <meta name="description" content="Learn about ChimpanSEO's journey, our mission to transform businesses through strategic SEO, and meet the team of experts behind our success." />
        <meta name="keywords" content="about ChimpanSEO, SEO experts, SEO team, SEO company history, SEO mission, SEO values" />
        <link rel="canonical" href="https://chimpanseo.com/about" />
      </Helmet>

      {/* Hero section */}
      <section 
        id="about-top" 
        ref={aboutTopRef} 
        className="relative pt-20 pb-24 md:pt-24 md:pb-32 bg-gradient-to-b from-green-lightest to-white overflow-hidden"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-text-black leading-tight">
              About ChimpanSEO
            </h1>
            <p className="text-lg md:text-xl text-text-gray leading-relaxed mb-8">
              We're on a mission to transform how businesses approach SEO, bringing clarity, 
              transparency, and measurable results to digital marketing strategies.
            </p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-full h-full" aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <path 
              d="M0,100 C200,50 400,150 1000,100 L1000,1000 L0,1000 Z" 
              fill="var(--color-vibrant-green-lighter)"
              opacity="0.2"
            />
          </svg>
        </div>
      </section>

      {/* Our Story section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-text-black">
                Our Story
              </h2>
              <p className="text-lg text-text-gray mb-6 leading-relaxed">
                ChimpanSEO was founded in 2018 by a team of digital marketing veterans who saw a gap in the market. 
                Too many businesses were getting lost in the complexity of SEO or being misled by agencies 
                promising unrealistic results.
              </p>
              <p className="text-lg text-text-gray mb-6 leading-relaxed">
                We set out to create an SEO agency built on transparency, education, and measurable outcomes. 
                Our name ChimpanSEO reflects our approach: intelligent strategy combined with agile execution, 
                just like our primate namesakes who are known for their intelligence and adaptability.
              </p>
              <p className="text-lg text-text-gray leading-relaxed">
                Today, we've grown from a small team of 3 to a diverse group of 25+ SEO specialists, content 
                strategists, and data analysts who work together to deliver industry-leading results for our clients.
              </p>
            </div>
            <div className="relative">
              <div className="bg-green-lightest p-8 rounded-xl shadow-lg relative z-10">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-green-dark mb-2">5+</p>
                    <p className="text-sm text-text-gray">Years in business</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-green-dark mb-2">25+</p>
                    <p className="text-sm text-text-gray">Team members</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-green-dark mb-2">200+</p>
                    <p className="text-sm text-text-gray">Happy clients</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-green-dark mb-2">98%</p>
                    <p className="text-sm text-text-gray">Client retention</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-vibrant-green rounded-full opacity-20"></div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-green-dark rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values section */}
      <section className="py-16 md:py-24 bg-neutral-lighterGray">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-text-black">
              Our Mission & Values
            </h2>
            <p className="text-lg text-text-gray">
              At ChimpanSEO, our values guide everything we do - from how we interact with clients 
              to how we develop and execute strategies. These core principles help us deliver 
              exceptional service and results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="bg-green-lightest p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-green-dark" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-text-black">Data-Driven Results</h3>
              <p className="text-text-gray">
                We base our strategies on real data, not guesswork. Every recommendation 
                we make is supported by analytics and industry insights to ensure measurable outcomes.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="bg-green-lightest p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <Lightbulb className="h-8 w-8 text-green-dark" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-text-black">Innovative Approach</h3>
              <p className="text-text-gray">
                The digital landscape is always evolving, and so are we. We continuously research, 
                test, and implement new strategies to keep our clients ahead of the competition.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="bg-green-lightest p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <Heart className="h-8 w-8 text-green-dark" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-text-black">Client Partnership</h3>
              <p className="text-text-gray">
                We see ourselves as an extension of your team. We work closely with clients, 
                educating them throughout the process and ensuring strategies align with their business goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-text-black">
              Meet Our Leadership Team
            </h2>
            <p className="text-lg text-text-gray">
              The minds behind ChimpanSEO combine decades of experience in digital marketing, 
              data analysis, and business strategy to deliver exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
              <div className="h-64 bg-green-light flex items-center justify-center">
                <Users className="h-32 w-32 text-green-dark opacity-30" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-text-black">Sarah Johnson</h3>
                <p className="text-green-dark mb-4">Founder & CEO</p>
                <p className="text-text-gray mb-4">
                  With 15+ years in digital marketing, Sarah leads our strategic vision and client relationships.
                </p>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
              <div className="h-64 bg-green-light flex items-center justify-center">
                <Users className="h-32 w-32 text-green-dark opacity-30" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-text-black">Michael Chen</h3>
                <p className="text-green-dark mb-4">Technical SEO Director</p>
                <p className="text-text-gray mb-4">
                  Michael specializes in technical SEO audits and implementation, ensuring websites are fully optimized.
                </p>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
              <div className="h-64 bg-green-light flex items-center justify-center">
                <Users className="h-32 w-32 text-green-dark opacity-30" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-text-black">Jessica Rivera</h3>
                <p className="text-green-dark mb-4">Content Strategy Lead</p>
                <p className="text-text-gray mb-4">
                  Jessica develops content strategies that engage audiences and drive organic traffic growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-16 md:py-24 bg-green-lightest">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-text-black">
              Awards & Recognition
            </h2>
            <p className="text-lg text-text-gray">
              Our commitment to excellence has been recognized within the industry. 
              We're proud of these achievements that reflect our dedication to our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition-shadow duration-300">
              <div className="bg-green-lightest p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-dark" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-text-black">Best SEO Agency</h3>
              <p className="text-sm text-text-gray">Digital Marketing Awards, 2023</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition-shadow duration-300">
              <div className="bg-green-lightest p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-dark" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-text-black">Most Innovative Strategy</h3>
              <p className="text-sm text-text-gray">Search Engine Journal, 2022</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition-shadow duration-300">
              <div className="bg-green-lightest p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-dark" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-text-black">Client Satisfaction</h3>
              <p className="text-sm text-text-gray">Business Excellence Awards, 2022</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition-shadow duration-300">
              <div className="bg-green-lightest p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-dark" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-text-black">Top 50 Agency</h3>
              <p className="text-sm text-text-gray">Marketing Weekly, 2021</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-vibrant-green text-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-text-black">
              Ready to Transform Your Online Presence?
            </h2>
            <p className="text-lg mb-8 text-text-black opacity-80">
              Join the hundreds of businesses that have grown with our strategic SEO approach.
              Contact us today to schedule a free consultation.
            </p>
            <a 
              href="/contact" 
              className="inline-block bg-green-dark hover:bg-white text-white hover:text-green-dark font-bold px-10 py-5 rounded-full text-xl shadow-lg border-2 border-transparent hover:border-green-dark transition-all duration-300 hover:scale-105 transform"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full opacity-10" style={{ transform: 'translate(-30%, -30%)' }}></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white rounded-full opacity-10" style={{ transform: 'translate(30%, 30%)' }}></div>
      </section>
    </>
  );
};

export default About;