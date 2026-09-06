"use client";

import { ExternalLink, MapPin } from "lucide-react";
import { useState } from "react";
import { fullAddress, googleMapsSearchUrl, siteConfig } from "@/src/config/site";

const mapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim();
const mapsEmbedUrl = mapsApiKey
  ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(mapsApiKey)}&q=${encodeURIComponent(
      fullAddress
    )}`
  : "";

function MapFallback() {
  return (
    <div className="map-fallback">
      <div className="map-fallback-icon" aria-hidden="true">
        <MapPin size={24} />
      </div>
      <div>
        <strong>{siteConfig.companyName}</strong>
        <span>Jawahar Nagar, Jaipur</span>
      </div>
      <a className="button button-outline" href={googleMapsSearchUrl} target="_blank" rel="noreferrer">
        View Location
        <ExternalLink aria-hidden="true" size={16} />
      </a>
    </div>
  );
}

export function GoogleMap() {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!mapsEmbedUrl || failed) {
    return <MapFallback />;
  }

  return (
    <div className="google-map">
      {!loaded ? <div className="google-map-loading">Loading map...</div> : null}
      <iframe
        title="MELANGE EDU location on Google Maps"
        src={mapsEmbedUrl}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
