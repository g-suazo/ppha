import { Helmet } from "react-helmet-async";

export default function PageHelmet({ helmet }) {
  if (!helmet) return null;

  return (
    <Helmet>
      <title>{helmet.title}</title>
      {helmet.description && <meta name="description" content={helmet.description} />}
      {helmet.keywords && <meta name="keywords" content={helmet.keywords} />}
      {helmet.robots && <meta name="robots" content={helmet.robots} />}
      {helmet.canonical && <link rel="canonical" href={helmet.canonical} />}
      {helmet.ogTitle && <meta property="og:title" content={helmet.ogTitle} />}
      {helmet.ogDescription && (
        <meta property="og:description" content={helmet.ogDescription} />
      )}
      {helmet.ogType && <meta property="og:type" content={helmet.ogType} />}
      {helmet.ogImage && <meta property="og:image" content={helmet.ogImage} />}
      {helmet.twitterTitle && <meta name="twitter:title" content={helmet.twitterTitle} />}
      {helmet.twitterDescription && (
        <meta name="twitter:description" content={helmet.twitterDescription} />
      )}
      {helmet.twitterImage && <meta name="twitter:image" content={helmet.twitterImage} />}
    </Helmet>
  );
}
