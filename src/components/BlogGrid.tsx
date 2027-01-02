"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import '@/utils/articleLayout.css';
import AiLabel, { aiLabelId } from '@/components/AiLabel';

interface Author {
    name: string;
    image: string;
}

interface PostWithAuthor {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    aiImage: boolean;
    tags: string[];
    cluster: string;
    author: Author | null;
}

interface ClusterInfo {
    id: string;
    label: string;
    count: number;
}

interface BlogGridProps {
    posts: PostWithAuthor[];
    clusters: ClusterInfo[];
}

const cardHovers: Record<string, string> = {
    "/images/blog/ai-chatbot-trainen-fietsenwinkel-data.jpg": "/images/blog/ai-chatbot-trainen-fietsenwinkel-data-2.jpg",
    "/images/blog/ai-routing-fietsenwinkel-spoed-of-standaard.jpg": "/images/blog/ai-routing-fietsenwinkel-spoed-of-standaard-2.jpg",
    "/images/blog/ai-telefonist-levertijd-fietsenmaker.jpg": "/images/blog/ai-telefonist-levertijd-fietsenmaker-2.jpg",
    "/images/blog/ai-telefonist-trainen-fietsenwinkel.jpg": "/images/blog/ai-telefonist-trainen-fietsenwinkel-2.jpg",
    "/images/blog/ai-telefoniste-voor-fietsenmakers.png": "/images/blog/ai-telefoniste-voor-fietsenmakers-2.jpg",
    "/images/blog/apple-business-connect-fietsenwinkel-siri.jpg": "/images/blog/apple-business-connect-fietsenwinkel-siri-2.jpg",
    "/images/blog/avg-klantfotos-fietsenwinkel-instagram.jpg": "/images/blog/avg-klantfotos-fietsenwinkel-instagram-2.jpg",
    "/images/blog/bedrijfsfietsen-b2b-leveringen-fietsenmaker.jpg": "/images/blog/bedrijfsfietsen-b2b-leveringen-fietsenmaker-2.jpg",
    "/images/blog/bedrijfssoftware-migreren-fietsenwinkel.jpg": "/images/blog/bedrijfssoftware-migreren-fietsenwinkel-2.jpg",
    "/images/blog/beste-kassasysteem-fietswinkels-2026.png": "/images/blog/beste-kassasysteem-fietswinkels-2026-2.jpg",
    "/images/blog/buurtwerk-fietsenwinkel-lokale-zichtbaarheid-boekingen.jpg": "/images/blog/buurtwerk-fietsenwinkel-lokale-zichtbaarheid-boekingen-2.jpg",
    "/images/blog/carbon-frame-ct-scan-inspectie-voor-wielrenners.jpg": "/images/blog/carbon-frame-ct-scan-inspectie-voor-wielrenners-2.jpg",
    "/images/blog/chatbot-functies-fietsenwinkel.jpg": "/images/blog/chatbot-functies-fietsenwinkel-2.jpg",
    "/images/blog/chatbot-gesprekken-lezen-fietsenwinkel-gemiste-klussen.jpg": "/images/blog/chatbot-gesprekken-lezen-fietsenwinkel-gemiste-klussen-2.jpg",
    "/images/blog/concurrentieanalyse-fietsenwinkels-6-datapunten.jpg": "/images/blog/concurrentieanalyse-fietsenwinkels-6-datapunten-2.jpg",
    "/images/blog/crm-meerdere-monteurs-notities-delen-fietsenwinkel.jpg": "/images/blog/crm-meerdere-monteurs-notities-delen-fietsenwinkel-2.jpg",
    "/images/blog/crm-voor-fietsenwinkels-klantkaart-per-fiets.jpg": "/images/blog/crm-voor-fietsenwinkels-klantkaart-per-fiets-2.jpg",
    "/images/blog/cross-sell-mailflow-reparatie-e-bike-upgrade.jpg": "/images/blog/cross-sell-mailflow-reparatie-e-bike-upgrade-2.jpg",
    "/images/blog/diefstalbeveiliging-fiets-gps-airtag-en-service.jpg": "/images/blog/diefstalbeveiliging-fiets-gps-airtag-en-service-2.jpg",
    "/images/blog/digitaal-planbord-fietswerkplaats.jpg": "/images/blog/digitaal-planbord-fietswerkplaats-2.jpg",
    "/images/blog/digitale-handtekening-fiets-ophalen-werkplaats.jpg": "/images/blog/digitale-handtekening-fiets-ophalen-werkplaats-2.jpg",
    "/images/blog/e-bike-onderhoud-extra-omzet-fietsenmaker.jpg": "/images/blog/e-bike-onderhoud-extra-omzet-fietsenmaker-2.jpg",
    "/images/blog/e-bike-onderhoud-vragen-fietsenmaker.jpg": "/images/blog/e-bike-onderhoud-vragen-fietsenmaker-2.jpg",
    "/images/blog/e-bike-reparaties-fietsenmaker-populair.jpg": "/images/blog/e-bike-reparaties-fietsenmaker-populair-2.jpg",
    "/images/blog/e-bike-reparaties-no-shows-fietsenmaker.jpg": "/images/blog/e-bike-reparaties-no-shows-fietsenmaker-2.jpg",
    "/images/blog/e-bike-werkplaats-doorlooptijd-verkorten.jpg": "/images/blog/e-bike-werkplaats-doorlooptijd-verkorten-2.jpg",
    "/images/blog/eenmalige-reparatie-vaste-klant-fietsenmaker.jpg": "/images/blog/eenmalige-reparatie-vaste-klant-fietsenmaker-2.jpg",
    "/images/blog/eigen-merk-fiets-samenstellen-private-label.jpg": "/images/blog/eigen-merk-fiets-samenstellen-private-label-2.jpg",
    "/images/blog/elite-fietsenmaker-app.png": "/images/blog/elite-fietsenmaker-app-2.jpg",
    "/images/blog/email-marketing-fietswinkel-onderhoud.png": "/images/blog/email-marketing-fietswinkel-onderhoud-2.jpg",
    "/images/blog/fiets-klaar-melding-klanten-blij.png": "/images/blog/fiets-klaar-melding-klanten-blij-2.jpg",
    "/images/blog/fiets-ophaalservice-automatiseren.jpg": "/images/blog/fiets-ophaalservice-automatiseren-2.jpg",
    "/images/blog/fietsenai-vs-personeel.png": "/images/blog/fietsenai-vs-personeel-2.jpg",
    "/images/blog/fietsenmaker-samenwerkingen-partnerschappen-groei.jpg": "/images/blog/fietsenmaker-samenwerkingen-partnerschappen-groei-2.jpg",
    "/images/blog/fietsenmaker-vindbaar-chatgpt-ai-search.jpg": "/images/blog/fietsenmaker-vindbaar-chatgpt-ai-search-2.jpg",
    "/images/blog/fietsenwinkel-automatiseren.jpg": "/images/blog/fietsenwinkel-automatiseren-2.jpg",
    "/images/blog/fietsenwinkel-leads-binnenhalen.jpg": "/images/blog/fietsenwinkel-leads-binnenhalen-2.jpg",
    "/images/blog/fietsenwinkel-reparatie-no-shows-voorkomen.jpg": "/images/blog/fietsenwinkel-reparatie-no-shows-voorkomen-2.jpg",
    "/images/blog/fietsenwinkel-seizoenspiek-voorjaar-2026.jpg": "/images/blog/fietsenwinkel-seizoenspiek-voorjaar-2026-2.jpg",
    "/images/blog/fietsenwinkel-vindbaar-google-lokaal.jpg": "/images/blog/fietsenwinkel-vindbaar-google-lokaal-2.jpg",
    "/images/blog/fietsenwinkel-werkplaats-no-shows-voorkomen.jpg": "/images/blog/fietsenwinkel-werkplaats-no-shows-voorkomen-2.jpg",
    "/images/blog/fietsreparatie-aanvragen-website-leads.jpg": "/images/blog/fietsreparatie-aanvragen-website-leads-2.jpg",
    "/images/blog/fietsreparatie-niet-opgehaald-wat-nu.jpg": "/images/blog/fietsreparatie-niet-opgehaald-wat-nu-2.jpg",
    "/images/blog/fietsverzekering-claim-opvolgen-fietsenmaker-sticky-service-klantcommunicatie.jpg": "/images/blog/fietsverzekering-claim-opvolgen-fietsenmaker-sticky-service-klantcommunicatie-2.jpg",
    "/images/blog/fietswinkel-google-fotos-posts-opvallen.jpg": "/images/blog/fietswinkel-google-fotos-posts-opvallen-2.jpg",
    "/images/blog/fietswinkel-online-vindbaarheid-90-dagen-plan.jpg": "/images/blog/fietswinkel-online-vindbaarheid-90-dagen-plan-2.jpg",
    "/images/blog/fietswinkel-website-meer-klanten.png": "/images/blog/fietswinkel-website-meer-klanten-2.jpg",
    "/images/blog/google-bedrijfsprofiel-fietswinkel.jpg": "/images/blog/google-bedrijfsprofiel-fietswinkel-2.jpg",
    "/images/blog/google-bedrijfsprofiel-fietswinkel.png": "/images/blog/google-bedrijfsprofiel-fietswinkel-2.jpg",
    "/images/blog/google-bedrijfsprofiel-posts-fietsenwinkel-seizoen.jpg": "/images/blog/google-bedrijfsprofiel-posts-fietsenwinkel-seizoen-2.jpg",
    "/images/blog/google-bedrijfsprofiel-services-fietswinkel.jpg": "/images/blog/google-bedrijfsprofiel-services-fietswinkel-2.jpg",
    "/images/blog/google-lens-visueel-zoeken-fietsenmaker-vindbaar.jpg": "/images/blog/google-lens-visueel-zoeken-fietsenmaker-vindbaar-2.jpg",
    "/images/blog/google-maps-fietswinkel-optimaliseren.jpg": "/images/blog/google-maps-fietswinkel-optimaliseren-2.jpg",
    "/images/blog/google-qa-fietsenmaker-vragen-vooraf-beantwoorden.jpg": "/images/blog/google-qa-fietsenmaker-vragen-vooraf-beantwoorden-2.jpg",
    "/images/blog/hoe-ai-fietsenmakers-helpt.jpg": "/images/blog/hoe-ai-fietsenmakers-helpt-2.jpg",
    "/images/blog/hoe-ai-fietsenmakers-helpt.png": "/images/blog/hoe-ai-fietsenmakers-helpt-2.jpg",
    "/images/blog/hoe-een-fietswinkel-meer-klanten-trekt-via-google.png": "/images/blog/hoe-een-fietswinkel-meer-klanten-trekt-via-google-2.jpg",
    "/images/blog/hoe-fietswinkel-ai-gebruikt-service-marketing.png": "/images/blog/hoe-fietswinkel-ai-gebruikt-service-marketing-2.jpg",
    "/images/blog/instagram-contentkalender-fietsenwinkel-30-dagen.jpg": "/images/blog/instagram-contentkalender-fietsenwinkel-30-dagen-2.jpg",
    "/images/blog/instagram-fietsenmaker-7-content-ideeen-werken.jpg": "/images/blog/instagram-fietsenmaker-7-content-ideeen-werken-2.jpg",
    "/images/blog/instagram-reels-fietsenmaker-5-formats.jpg": "/images/blog/instagram-reels-fietsenmaker-5-formats-2.jpg",
    "/images/blog/intake-formulier-fietsenwinkel-website-velden.jpg": "/images/blog/intake-formulier-fietsenwinkel-website-velden-2.jpg",
    "/images/blog/kassasysteem-fietsenwinkel-pin-werkbon-voorraad.jpg": "/images/blog/kassasysteem-fietsenwinkel-pin-werkbon-voorraad-2.jpg",
    "/images/blog/klantsegmentatie-fietsenwinkel-whatsapp-flows.jpg": "/images/blog/klantsegmentatie-fietsenwinkel-whatsapp-flows-2.jpg",
    "/images/blog/klanttevredenheid-fietswinkel-loyale-klanten.jpg": "/images/blog/klanttevredenheid-fietswinkel-loyale-klanten-2.jpg",
    "/images/blog/laadtijd-fietsenwinkel-website-mobiel.jpg": "/images/blog/laadtijd-fietsenwinkel-website-mobiel-2.jpg",
    "/images/blog/lead-opvolging-fietswinkel-aanvragen.jpg": "/images/blog/lead-opvolging-fietswinkel-aanvragen-2.jpg",
    "/images/blog/leadgeneratie-fietswinkel.png": "/images/blog/leadgeneratie-fietswinkel-2.jpg",
    "/images/blog/leads-opvolgen-fietsenwinkel-reparatie.jpg": "/images/blog/leads-opvolgen-fietsenwinkel-reparatie-2.jpg",
    "/images/blog/lease-a-bike-referrer-netwerk-fietsenmaker.jpg": "/images/blog/lease-a-bike-referrer-netwerk-fietsenmaker-2.jpg",
    "/images/blog/live-chat-of-ai-chatbot-fietsenwinkel-website.jpg": "/images/blog/live-chat-of-ai-chatbot-fietsenwinkel-website-2.jpg",
    "/images/blog/lokale-seo-seizoen-toeristische-fietsregio.jpg": "/images/blog/lokale-seo-seizoen-toeristische-fietsregio-2.jpg",
    "/images/blog/meer-google-reviews-fietswinkel.png": "/images/blog/meer-google-reviews-fietswinkel-2.jpg",
    "/images/blog/mond-tot-mondreclame-fietswinkel.png": "/images/blog/mond-tot-mondreclame-fietswinkel-2.jpg",
    "/images/blog/mtb-suspension-dropper-post-fietsenwinkel-specialisme.jpg": "/images/blog/mtb-suspension-dropper-post-fietsenwinkel-specialisme-2.jpg",
    "/images/blog/no-shows-fietswinkel-afspraken.jpg": "/images/blog/no-shows-fietswinkel-afspraken-2.jpg",
    "/images/blog/nps-fietsenwinkel-klanttevredenheid.jpg": "/images/blog/nps-fietsenwinkel-klanttevredenheid-2.jpg",
    "/images/blog/offerte-e-bike-reparatie-transparant-prijsgevoelige-klant.jpg": "/images/blog/offerte-e-bike-reparatie-transparant-prijsgevoelige-klant-2.jpg",
    "/images/blog/onderdelen-bestellen-digitale-werkbon-werkplaats.jpg": "/images/blog/onderdelen-bestellen-digitale-werkbon-werkplaats-2.jpg",
    "/images/blog/onderhoudsabonnement-fietsenmaker-whatsapp-flow.jpg": "/images/blog/onderhoudsabonnement-fietsenmaker-whatsapp-flow-2.jpg",
    "/images/blog/online-boeken-fietsenwinkel-software-vergelijking-website-conversie.jpg": "/images/blog/online-boeken-fietsenwinkel-software-vergelijking-website-conversie-2.jpg",
    "/images/blog/online-reputatie-fietswinkel.png": "/images/blog/online-reputatie-fietswinkel-2.jpg",
    "/images/blog/openingstijden-vakantiesluiting-automatisch-melden.jpg": "/images/blog/openingstijden-vakantiesluiting-automatisch-melden-2.jpg",
    "/images/blog/personal-branding-fietswinkel-regio.png": "/images/blog/personal-branding-fietswinkel-regio-2.jpg",
    "/images/blog/prijzen-communiceren-fietsenmaker.jpg": "/images/blog/prijzen-communiceren-fietsenmaker-2.jpg",
    "/images/blog/refurbished-e-bikes-doorverkopen-fietsenwinkel.jpg": "/images/blog/refurbished-e-bikes-doorverkopen-fietsenwinkel-2.jpg",
    "/images/blog/reparatiegarantie-vastleggen-werkbon-fietsenmaker.jpg": "/images/blog/reparatiegarantie-vastleggen-werkbon-fietsenmaker-2.jpg",
    "/images/blog/reparaties-toewijzen-juiste-monteur-fietsenmaker.jpg": "/images/blog/reparaties-toewijzen-juiste-monteur-fietsenmaker-2.jpg",
    "/images/blog/review-hardware-fietsenmaker-nfc-qr-sticker.jpg": "/images/blog/review-hardware-fietsenmaker-nfc-qr-sticker-2.jpg",
    "/images/blog/review-strategie-fietswinkel.jpg": "/images/blog/review-strategie-fietswinkel-2.jpg",
    "/images/blog/reviews-beantwoorden-automatiseren-ai-fietsenmaker.jpg": "/images/blog/reviews-beantwoorden-automatiseren-ai-fietsenmaker-2.jpg",
    "/images/blog/reviews-fietsenmaker-onderhoud-juiste-moment.jpg": "/images/blog/reviews-fietsenmaker-onderhoud-juiste-moment-2.jpg",
    "/images/blog/reviews-fietsenwinkel-google-automatisch.jpg": "/images/blog/reviews-fietsenwinkel-google-automatisch-2.jpg",
    "/images/blog/reviews-fietsenwinkel-na-reparatie.jpg": "/images/blog/reviews-fietsenwinkel-na-reparatie-2.jpg",
    "/images/blog/reviews-verzamelen-laagseizoen-fietsenmaker.jpg": "/images/blog/reviews-verzamelen-laagseizoen-fietsenmaker-2.jpg",
    "/images/blog/robot-fietsenmaker-band.jpg": "/images/blog/robot-fietsenmaker-band-2.jpg",
    "/images/blog/samenwerken-als-fietswinkel-partners.png": "/images/blog/samenwerken-als-fietswinkel-partners-2.jpg",
    "/images/blog/schema-markup-fietsenwinkel-bikestore-zoekresultaten.jpg": "/images/blog/schema-markup-fietsenwinkel-bikestore-zoekresultaten-2.jpg",
    "/images/blog/seizoensmarketing-fietswinkel.png": "/images/blog/seizoensmarketing-fietswinkel-2.jpg",
    "/images/blog/seizoensopslag-winterfiets-stalling-inplannen.jpg": "/images/blog/seizoensopslag-winterfiets-stalling-inplannen-2.jpg",
    "/images/blog/social-media-fietswinkels-online.png": "/images/blog/social-media-fietswinkels-online-2.jpg",
    "/images/blog/specialisatie-fietsenmaker.jpg": "/images/blog/specialisatie-fietsenmaker-2.jpg",
    "/images/blog/specialiseren-fietswinkel.png": "/images/blog/specialiseren-fietswinkel-2.jpg",
    "/images/blog/speed-pedelec-service-fietsenwinkel-specialisme.jpg": "/images/blog/speed-pedelec-service-fietsenwinkel-specialisme-2.jpg",
    "/images/blog/spoedtarief-vrijdagavond-ai-script-fietsenwinkel.jpg": "/images/blog/spoedtarief-vrijdagavond-ai-script-fietsenwinkel-2.jpg",
    "/images/blog/stadspaginas-fietsenwinkel-lokaal-ranken.jpg": "/images/blog/stadspaginas-fietsenwinkel-lokaal-ranken-2.jpg",
    "/images/blog/tiktok-voor-fietsenmakers-volle-agenda.jpg": "/images/blog/tiktok-voor-fietsenmakers-volle-agenda-2.jpg",
    "/images/blog/tweede-vestiging-openen-fietsenwinkel.jpg": "/images/blog/tweede-vestiging-openen-fietsenwinkel-2.jpg",
    "/images/blog/urenregistratie-monteurs-werkbon-app-fietswerkplaats.jpg": "/images/blog/urenregistratie-monteurs-werkbon-app-fietswerkplaats-2.jpg",
    "/images/blog/vaste-klanten-fietswinkel-ambassadeur.png": "/images/blog/vaste-klanten-fietswinkel-ambassadeur-2.jpg",
    "/images/blog/vindbaarheid-fietswinkel-online-klanten-trekken.jpg": "/images/blog/vindbaarheid-fietswinkel-online-klanten-trekken-2.jpg",
    "/images/blog/voice-ai-fietsenmaker-telefoontjes-tijdens-reparatie.jpg": "/images/blog/voice-ai-fietsenmaker-telefoontjes-tijdens-reparatie-2.jpg",
    "/images/blog/voice-ai-vs-voicemail-fietsenwinkel.jpg": "/images/blog/voice-ai-vs-voicemail-fietsenwinkel-2.jpg",
    "/images/blog/wachten-op-onderdelen-klant-automatisch-bijpraten.jpg": "/images/blog/wachten-op-onderdelen-klant-automatisch-bijpraten-2.jpg",
    "/images/blog/wat-is-chatgpt-hoe-gebruik-je-het-als-fietswinkel.png": "/images/blog/wat-is-chatgpt-hoe-gebruik-je-het-als-fietswinkel-2.jpg",
    "/images/blog/webshop-fietswinkel-online-verkopen.png": "/images/blog/webshop-fietswinkel-online-verkopen-2.jpg",
    "/images/blog/webshop-kassa-synchroon-fietsenwinkel.jpg": "/images/blog/webshop-kassa-synchroon-fietsenwinkel-2.jpg",
    "/images/blog/welkom-mailflow-nieuwe-fietsenwinkel-klanten.jpg": "/images/blog/welkom-mailflow-nieuwe-fietsenwinkel-klanten-2.jpg",
    "/images/blog/werkbon-administratie-fietswerkplaats-papier-naar-digitaal.jpg": "/images/blog/werkbon-administratie-fietswerkplaats-papier-naar-digitaal-2.jpg",
    "/images/blog/whatsapp-business-fietsenwinkel-opzet-status-broadcasts.jpg": "/images/blog/whatsapp-business-fietsenwinkel-opzet-status-broadcasts-2.jpg",
    "/images/blog/whatsapp-chatbot-fietsenwinkel-avondaanvragen-agenda.jpg": "/images/blog/whatsapp-chatbot-fietsenwinkel-avondaanvragen-agenda-2.jpg",
    "/images/blog/whatsapp-flow-fietsenwinkel-aanvraag-tot-review.jpg": "/images/blog/whatsapp-flow-fietsenwinkel-aanvraag-tot-review-2.jpg",
    "/images/blog/zakelijke-reviews-lease-bedrijfsklanten-fietsenmaker.jpg": "/images/blog/zakelijke-reviews-lease-bedrijfsklanten-fietsenmaker-2.jpg"
};

function getSupportImage(heroImage: string): string {
    return cardHovers[heroImage] || "";
}

export default function BlogGrid({ posts, clusters }: BlogGridProps) {
    const [activeCluster, setActiveCluster] = useState<string>("all");

    const filteredPosts = useMemo(() => {
        if (activeCluster === "all") return posts;
        return posts.filter((post) => post.cluster === activeCluster);
    }, [posts, activeCluster]);

    return (
        <>
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                <button
                    onClick={() => setActiveCluster("all")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCluster === "all"
                            ? "bg-[var(--secondary)] text-white shadow-md"
                            : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                    }`}
                >
                    Alles ({posts.length})
                </button>
                {clusters.map((cluster) => (
                    <button
                        key={cluster.id}
                        onClick={() => setActiveCluster(cluster.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            activeCluster === cluster.id
                                ? "bg-[var(--secondary)] text-white shadow-md"
                                : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                        }`}
                    >
                        {cluster.label} ({cluster.count})
                    </button>
                ))}
            </div>

            {/* Post grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                    <div
                        key={post.slug}
                        className="group flex flex-col h-full border border-[var(--card-border)] bg-[var(--card-background)] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="blog-card-img relative w-full overflow-hidden"
                        >
                            <Image
                                src={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                alt={post.title}
                                aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {getSupportImage(post.image) && (
                                <img
                                    src={getSupportImage(post.image)}
                                    alt={post.title}
                                    aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                    loading="lazy"
                                    className="absolute inset-0 z-10 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                            )}
                            {post.aiImage && <AiLabel id={aiLabelId(post.image)} />}
                        </Link>
                        <div className="flex flex-col flex-grow p-6">
                            <div className="flex gap-2 mb-3 flex-wrap">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-semibold text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--secondary)] transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                            </Link>
                            <p className="text-[var(--foreground-accent)] text-sm mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between text-xs text-[var(--foreground-accent)]">
                                <span>
                                    {new Date(post.date).toLocaleDateString("nl-NL", { timeZone: "Europe/Amsterdam",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                {post.author && (
                                    <div className="flex items-center gap-2">
                                        <Image
                                            src={post.author.image}
                                            alt={post.author.name}
                                            width={24}
                                            height={24}
                                            className="rounded-full"
                                        />
                                        <span>{post.author.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPosts.length === 0 && (
                <p className="text-center text-[var(--foreground-accent)] py-12">
                    Geen artikelen gevonden in deze categorie.
                </p>
            )}
        </>
    );
}
