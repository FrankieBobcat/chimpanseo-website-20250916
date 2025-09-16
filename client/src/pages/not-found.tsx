import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Helmet } from "react-helmet";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | ChimpanSEO</title>
        <meta name="description" content="The page you are looking for could not be found. Return to the ChimpanSEO homepage for SEO services and resources." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://chimpanseo.com/404" />
      </Helmet>
      
      <main className="flex-grow grid place-items-center px-6 py-24 sm:py-32 lg:px-8 bg-white">
        <div className="text-center max-w-md">
          <p className="text-base font-semibold text-green-dark">404</p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-6 text-base leading-7 text-gray-600">
            Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button 
              asChild
              className="bg-green-base hover:bg-green-dark text-text-black px-8 py-6 rounded-full text-base font-medium shadow-lg transition-transform duration-300 hover:scale-105 border-2 border-transparent hover:border-green-dark"
            >
              <Link href="/">Go back home</Link>
            </Button>
          </div>
        </div>
      </main>
    </>
  );
}
