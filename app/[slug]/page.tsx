import { getCategoryBySlug, converterCategories } from '@/lib/units';
import ConverterMain from '@/components/converter/ConverterMain';
import MathSuite from '@/components/converter/MathSuite';
import RelatedConverters from '@/components/layout/RelatedConverters';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { categorySEOData } from '@/lib/seo-data';
import { Calculator, CheckCircle2, HelpCircle, BookOpen, Hash } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const categoryData = getCategoryBySlug(slug);
  
  if (!categoryData) return { title: 'Not Found' };

  const data = categorySEOData[categoryData.id];
  
  if (data) {
    return {
      title: data.title,
      description: data.description,
    };
  }

  return {
    title: `${categoryData.name} Converter | OnlineCalculators.com`,
    description: `Free online ${categoryData.name} converter. Fast, accurate, and easy to use.`,
  };
}

export async function generateStaticParams() {
  return converterCategories.map((category) => ({
    slug: category.slug,
  }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categoryData = getCategoryBySlug(slug);

  if (!categoryData) {
    notFound();
  }

  const seo = categorySEOData[categoryData.id];

  if (!seo) {
    return <ConverterMain key={categoryData.id} categoryData={categoryData} />;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": `${categoryData.name} Converter`,
    "url": `https://onlinecalculators.com/${slug}`,
    "description": seo.description,
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "All",
    "featureList": [
      "Instant unit conversion",
      "Gamified progress tracking",
      "Mobile responsive design"
    ]
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": seo.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  const isMathSuite = ['percentage', 'scientific', 'geometry', 'algebra', 'statistics', 'trigonometry', 'fractions', 'discrete', 'health', 'finance', 'tax'].includes(categoryData.id);

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {isMathSuite ? (
          <MathSuite category={categoryData.id} categoryData={categoryData} />
      ) : (
          <ConverterMain key={categoryData.id} categoryData={categoryData} />
      )}

      {/* SEO Content Section */}
      <div className="mt-12 flex flex-col gap-10 px-4 sm:px-0">
        
        {/* Intro */}
        <section className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-50 rounded-xl">
              <Calculator className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-slate-800">{seo.h1}</h1>
          </div>
          <p className="text-slate-600 leading-relaxed">
            {seo.intro}
          </p>
        </section>

        {/* How to & Examples */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-500" /> {seo.howTo.title}
            </h2>
            <div className="flex flex-col gap-4 text-slate-600 text-sm">
              <p className="font-medium bg-blue-50 p-4 rounded-2xl border border-blue-100 text-blue-800">
                <strong>Pro Tip:</strong> {seo.howTo.snippet}
              </p>
              <ol className="flex flex-col gap-3 ml-4 list-decimal">
                {seo.howTo.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Hash className="w-5 h-5 text-orange-500" /> Common Conversions
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {seo.examples.map((ex, i) => (
                <div key={i} className="flex justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-700">{ex.label}</span>
                  <span className="text-primary font-black">{ex.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-violet-500" /> Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {seo.faqs.map((faq, i) => (
              <div key={i} className="group">
                <h3 className="text-base font-bold text-slate-800 mb-2 flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  {faq.question}
                </h3>
                <p className="text-sm text-slate-600 ml-7">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <RelatedConverters currentCategoryId={categoryData.id} />

      </div>
    </div>
  );
}
