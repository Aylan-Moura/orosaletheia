"use client";

import Script from "next/script";

export default function RefTagger() {
  return (
    <>
      <Script id="reftagger-settings" strategy="afterInteractive">
        {`
          var refTagger = {
            settings: {
              bibleVersion: "ARA",
              roundCorners: true,
              socialSharing: [],
              theme: "dark"
            }
          };
        `}
      </Script>
      <Script
        src="https://api.reftagger.com/v2/RefTagger.js"
        strategy="afterInteractive"
      />
    </>
  );
}
