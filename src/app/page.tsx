import ComingSoon from '@/components/coming-soon/ComingSoon'

const ComingSoonPage = () => {
  return (
    <>
      <ComingSoon />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Innovaft',
            url: 'https://innovaft.com',
            logo: 'https://innovaft.com/images/logo.png',
            description:
              'Innovaft is a modern IT company launching soon in Hisar! We offer smart tech solutions and train future professionals in Full Stack Development and UI/UX Design.',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Hisar',
              addressRegion: 'Haryana',
              addressCountry: 'India',
            },
            sameAs: [
              'https://x.com/InnovaftCo',
              'https://www.facebook.com/profile.php?id=61572956934556',
              'https://www.linkedin.com/company/innovaft',
            ],
          }),
        }}
      />
    </>
  )
}

export default ComingSoonPage
