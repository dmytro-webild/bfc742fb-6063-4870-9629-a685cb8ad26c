"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import HeroPersonalLinks from "@/components/sections/hero/HeroPersonalLinks";
import { Globe, MessageCircle, Sparkles, Brain, Megaphone, LayoutList } from "lucide-react";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";

export default function PersonalGridTemplatePage() {
    const titleSegments = [
        { type: "text" as const, content: "We craft" },
        { type: "image" as const, src: "http://img.b2bpic.net/free-photo/letter-q-made-green-grass-with-flowers-isolated-white-font-your-design_169016-57325.jpg", alt: "AI Innovation" },
        { type: "text" as const, content: "AI Automations,"}, 
        { type: "image" as const, src: "http://img.b2bpic.net/free-photo/glowing-warning-triangle-with-digital-distortion-black-background_84443-91300.jpg", alt: "Digital Marketing" },
        { type: "text" as const, content: "Digital Marketing," },
        { type: "image" as const, src: "http://img.b2bpic.net/free-photo/beautiful-excited-asian-girl-having-fun-awesome-concert-making-rock-n-roll-gesture-showing-tongue-as-smiling-carefree-dancing-cool-music-standing-white-wall_176420-37285.jpg", alt: "AI Website Design" },
        { type: "text" as const, content: "and AI-Powered Websites." }
    ];

    const socialLinks = [
        { icon: Globe, label: "Our Website", href: "#" },
        { icon: MessageCircle, label: "Contact Us", href: "#" },
        { icon: Sparkles, label: "AI Insights", href: "#" }
    ];

    const linkCards = [
        {
            icon: Brain,
            title: "Boost Efficiency with AI Automations",            description: "Streamline workflows and optimize operations for businesses small and large.",            button: { text: "Learn More", href: "https://gamma.app/docs/Launch-Your-Business-Into-the-AI-Era-3jyrnspfbucg8qn" }
        },
        {
            icon: Megaphone,
            title: "Elevate Your Digital Marketing",            description: "Leverage AI for targeted campaigns, content creation, and measurable growth.",            button: { text: "Discover Strategies", href: "https://gamma.app/docs/Launch-Your-Business-Into-the-AI-Era-3jyrnspfbucg8qn" }
        },
        {
            icon: LayoutList,
            title: "Build Next-Gen AI Websites",            description: "Develop intelligent, dynamic websites designed for performance and user engagement.",            button: { text: "See Solutions", href: "https://gamma.app/docs/Launch-Your-Business-Into-the-AI-Era-3jyrnspfbucg8qn" }
        }
    ];

    return (
        <ThemeProvider
            defaultButtonVariant="text-stagger"
            defaultTextAnimation="entrance-slide"
            borderRadius="rounded"
            contentWidth="medium"
            sizing="medium"
            background="none"
            cardStyle="gradient-bordered"
            primaryButtonStyle="flat"
            secondaryButtonStyle="solid"
            headingFontWeight="medium"
        >
            <NavbarLayoutFloatingInline
                logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C9gXvKiqeUxpYZSYQSPOgJxRHe/uploaded-1780545729127-u9rhdd35.png"
                logoAlt="Ai kickstart logo"
                brandName="Ai kickstart"
                navItems={[
                    { name: "Home", id: "/" },
                    { name: "Contact Us", id: "#" }
                ]}
                button={{ text: "Get Started", href: "https://gamma.app/docs/Launch-Your-Business-Into-the-AI-Era-3jyrnspfbucg8qn" }}
            />
            <HeroPersonalLinks
                background={{ variant: "downward-rays-animated-grid" }}
                title="Unlock Growth with Ai kickstart"
                titleSegments={titleSegments}
                socialLinks={socialLinks}
                linkCards={linkCards}
            />
        </ThemeProvider>
    );
}