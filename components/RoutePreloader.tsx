"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// All main routes to prefetch on load
const ROUTES = [
    "/",
    "/solutions",
    "/about",
    "/portfolio",
    "/blog",
    "/events",
    "/news",
    "/contact",
];

/**
 * Silently prefetches all main routes after page load.
 * This pre-warms Next.js's route cache so subsequent navigations are instant.
 * Uses requestIdleCallback to avoid competing with paint/hydration.
 */
export default function RoutePreloader() {
    const router = useRouter();

    useEffect(() => {
        const prefetchAll = () => {
            ROUTES.forEach((route) => {
                router.prefetch(route);
            });
        };

        // Use idle time so prefetching doesn't compete with page rendering
        if ("requestIdleCallback" in window) {
            const id = requestIdleCallback(prefetchAll, { timeout: 2000 });
            return () => cancelIdleCallback(id);
        } else {
            // Fallback for Safari
            const t = setTimeout(prefetchAll, 500);
            return () => clearTimeout(t);
        }
    }, [router]);

    return null;
}
