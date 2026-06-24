"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import HeroWorkScrollStack from "@/components/sections/hero/HeroWorkScrollStack";
import { Brain, Megaphone, LayoutList } from "lucide-react";
import NavbarFloatingLogo from "@/components/ui/NavbarFloatingLogo";

export default function PersonalGridTemplatePage() {
    const navItems = [
        { name: "Home", href: "/" },
        { name: "Contact", href: "/contact" }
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
            <NavbarFloatingLogo
                logo="Ai kickstart"
                logoImageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C9gXvKiqeUxpYZSYQSPOgJxRHe/uploaded-1780545729127-u9rhdd35.png"
                navItems={navItems}
                ctaButton={{ text: "Get Started", href: "https://www.aikickstart.com/get-started" }}
            />
            <div id="hero" data-section="hero" data-webild-component="HeroWorkScrollStack" data-webild-component-path="@/components/sections/hero/HeroWorkScrollStack">
                <HeroWorkScrollStack
                    tag="Innovation"
                    title="Unlock Growth with"
                    titleHighlight="Ai kickstart"
                    description="We craft AI Automations, Digital Marketing strategies, and AI-Powered Websites."
                    descriptionMuted="Performance-driven solutions for the modern AI era."
                    primaryButton={{ text: "Get Started", href: "https://www.aikickstart.com/get-started", avatarSrc: "", avatarLabel: "" }}
                    sectionTag="Services"
                    sectionTitle="Our Core Expertise"
                    sectionDescription="Transforming business landscapes through intelligent technology."
                    items={[
                        { title: "AI Automations", description: "Boost Efficiency with AI Automations. Streamline workflows and optimize operations.", imageSrc: "http://img.b2bpic.net/free-photo/letter-q-made-green-grass-with-flowers-isolated-white-font-your-design_169016-57325.jpg", tag: "Workflow" },
                        { title: "Digital Marketing", description: "Elevate Your Digital Marketing. Leverage AI for targeted campaigns and measurable growth.", imageSrc: "http://img.b2bpic.net/free-photo/glowing-warning-triangle-with-digital-distortion-black-background_84443-91300.jpg", tag: "Strategy" },
                        { title: "Next-Gen Websites", description: "Build Next-Gen AI Websites. Develop intelligent, dynamic sites for performance and user engagement.", imageSrc: "http://img.b2bpic.net/free-photo/beautiful-excited-asian-girl-having-fun-awesome-concert-making-rock-n-roll-gesture-showing-tongue-as-smiling-carefree-dancing-cool-music-standing-white-wall_176420-37285.jpg", tag: "Design" }
                    ]}
                />
            </div>
        </ThemeProvider>
    );
}