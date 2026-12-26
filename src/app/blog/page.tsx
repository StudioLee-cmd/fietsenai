import React from 'react';
import { getAllPosts } from '@/utils/posts';
import { getAuthorBySlug } from '@/data/authors';
import Container from '@/components/Container';
import BlogGrid from '@/components/BlogGrid';
import BlogSearch from '@/components/BlogSearch';

import type { Metadata } from "next";
import { siteDetails } from "@/data/siteDetails";
import { isRealisticAi, supportPicture } from '@/utils/aiPicture';

export const metadata: Metadata = {
    title: `Blog over AI voor ${siteDetails.niche.toLowerCase()} | ${siteDetails.siteName}`,
    description: `Artikelen en tips over AI voor ${siteDetails.niche.toLowerCase()}: minder tijd aan de telefoon, slimmer plannen en meer reviews verzamelen zonder extra werk.`,
    alternates: { canonical: `${siteDetails.siteUrl}blog` },
};

const CLUSTER_LABELS: Record<string, string> = {
    "vindbaarheid": "Vindbaarheid",
    "voice-ai": "Voice AI",
    "chatbot": "Chatbot",
    "reviews": "Reviews",
    "website": "Website",
    "social-media": "Social Media",
    "automatisering": "Automatisering",
    "branding": "Branding",
};

const BlogPage = async () => {
    const posts = await Promise.resolve(getAllPosts());

    const postsWithAuthors = posts.map((post) => {
        const author = getAuthorBySlug(post.authorSlug);
        return {
            slug: post.slug,
            title: post.title,
            excerpt: post.excerpt,
            date: post.date,
            image: post.image,
            aiImage: isRealisticAi(post.image) || isRealisticAi(supportPicture(post.image)),
            tags: post.tags,
            cluster: post.cluster,
            author: author ? { name: author.name, image: author.image } : null,
        };
    });

    const clusterCounts = new Map<string, number>();
    posts.forEach((post) => {
        if (post.cluster) {
            clusterCounts.set(post.cluster, (clusterCounts.get(post.cluster) || 0) + 1);
        }
    });

    const clusters = Array.from(clusterCounts.entries())
        .map(([id, count]) => ({
            id,
            label: CLUSTER_LABELS[id] || id,
            count,
        }))
        .sort((a, b) => b.count - a.count);

    const SITE_URL = siteDetails.siteUrl.replace(/\/$/, '');
    const blogUrl = `${SITE_URL}/blog`;
    const collectionSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': blogUrl,
        url: blogUrl,
        name: `Blog over AI voor ${siteDetails.niche.toLowerCase()}`,
        inLanguage: 'nl',
        isPartOf: { '@type': 'WebSite', name: siteDetails.siteName, url: `${SITE_URL}/` },
        mainEntity: {
            '@type': 'ItemList',
            numberOfItems: posts.length,
            itemListElement: posts.map((post, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                url: `${SITE_URL}/blog/${post.slug}`,
                name: post.title,
            })),
        },
    };
    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: blogUrl },
        ],
    };

    return (
        <div className="py-24 bg-[var(--background)]">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <Container>
                <div className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--foreground)]">Blog: software en AI voor de fietsenmaker</h1>
                    <p className="text-xl text-[var(--foreground-accent)] max-w-2xl mx-auto">
                        Praktische uitleg over werkplaatssoftware, de werkbon-app, de kassakoppeling en AI voor de fietsenwerkplaats. Geschreven voor fietsenmakers en fietsenwinkels die minder tijd aan de telefoon en de administratie willen kwijt zijn. Alle artikelen zijn gratis te lezen, zonder account.
                    </p>
                </div>

                <BlogSearch />
                <BlogGrid posts={postsWithAuthors} clusters={clusters} />
            </Container>
        </div>
    );
};

export default BlogPage;
