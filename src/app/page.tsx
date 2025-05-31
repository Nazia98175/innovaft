import ComingSoon from "@/components/coming-soon/ComingSoon";

const ComingSoonPage = () => {
  const domain = process.env.NEXT_PUBLIC_WEBSITE_URL || "https://innovaft.com";
  const logoUrl = `${domain}/images/logo.png`;

  return (
    <>
      <ComingSoon />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Innovaft",
            url: "https://innovaft.com",
            logo: logoUrl,
            description:
              "nnovaft is a leading IT company in Hisar offering powerful tech solutions and hands-on training in Full Stack Development, UI/UX Design, Web Development, and more. Join our upcoming launch and start your tech journey!",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Hisar",
              addressRegion: "Haryana",
              addressCountry: "India",
            },
            sameAs: [
              "https://x.com/InnovaftCo",
              "https://www.facebook.com/profile.php?id=61572956934556",
              "https://www.linkedin.com/company/innovaft",
            ],
          }),
        }}
      />
    </>
  );
};

export default ComingSoonPage;
