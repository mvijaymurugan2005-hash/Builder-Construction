import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { getPublishedServices, getSiteContent } from "@/lib/supabase/queries";
import { SITE_URL } from "@/config/site";

export const revalidate = 60;

export default async function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [content, services] = await Promise.all([
    getSiteContent(),
    getPublishedServices(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: content.brand.companyName,
    url: SITE_URL,
    description: content.brand.metaDescription,
    email: content.contact.email,
    telephone: content.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: content.contact.address,
    },
    sameAs: [
      content.social.linkedin,
      content.social.twitter,
      content.social.instagram,
      content.social.facebook,
    ].filter(Boolean),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar brand={content.brand} />
      <main className="flex-1">{children}</main>
      <Footer content={content} services={services} />
      <WhatsAppButton
        whatsappNumber={content.contact.whatsappNumber}
        defaultMessage={content.contact.whatsappMessage}
      />
    </div>
  );
}
