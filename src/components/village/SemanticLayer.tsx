"use client";

import Script from "next/script";

interface SemanticLayerProps {
  name: string;
  title: string;
  description: string;
  url: string;
  skills: string[];
  socials: { github?: string; linkedin?: string; email?: string };
}

export default function SemanticLayer({
  name,
  title,
  description,
  url,
  skills,
  socials,
}: SemanticLayerProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle: title,
    description,
    url,
    knowsAbout: skills,
    sameAs: [
      socials.github,
      socials.linkedin,
    ].filter(Boolean),
    email: socials.email,
  };

  return (
    <>
      {/* Visually hidden semantic HTML for SEO crawlers */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: "hidden",
          clip: "rect(0,0,0,0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      >
        <h1>{name}</h1>
        <p>{title}</p>
        <p>{description}</p>
        <ul>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>

      <Script
        id="json-ld-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
