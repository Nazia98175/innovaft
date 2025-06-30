"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AbobeiIcon, AdobeIcon, AdobePsIcon, CssIcon, DartIcon, ElementorIcon, FirebaseIcon, FlutterIcon, GithubIconWeOffer, HtmlIcon, JsIcon, MongoDbIcon, NextIcon, NodeIcon, PostGresSql, ReactNativeIcon, TailwindIcon, TsIcon, UiFigmaIcon, WeOfferAwsIcon, WeOfferCloudIcon, WeOfferDocekerIcon, WeOfferNetlifyIcon, WeOfferRailwayIcon, WeOfferVercelIcon, WordPressIcon } from "@/components/common/AppIcons";

const toolIconMap: Record<string, React.ReactNode> = {
    HTML: <HtmlIcon />,
    CSS: <CssIcon />,
    JavaScript: <JsIcon />,
    "Next.js": <NextIcon />,
    TypeScript: <TsIcon />,
    "Tailwind CSS": <TailwindIcon />,
    "Express.js": <JsIcon />,
    "Node.js": <NodeIcon />,
    MongoDB: <MongoDbIcon />,
    PostgreSQL: <PostGresSql />,
    Figma: <UiFigmaIcon />,
    "Adobe XD": <AdobeIcon />,
    "Adobe Photoshop": <AdobePsIcon />,
    "Adobe Illustrator": <AbobeiIcon />,
    Flutter: <FlutterIcon />,
    Dart: <DartIcon />,
    "React Native": <ReactNativeIcon />,
    Firebase: <FirebaseIcon />,
    WordPress: <WordPressIcon />,
    Elementor: <ElementorIcon />,
    React: <ReactNativeIcon />,
   
};

export const ToolCarousel = ({ tools }: { tools: string[] }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const requestRef = useRef<number | null>(null);
    const [items, setItems] = useState<HTMLElement[]>([]);
    const [clones, setClones] = useState<HTMLElement[]>([]);
    const speed = 50;

    useEffect(() => {
        if (!containerRef.current) return;
        const container = containerRef.current;
        const originalItems = Array.from(container.children) as HTMLElement[];
        if (originalItems.length === 0) return;

        setItems(originalItems);
        const newClones = originalItems.map(item => {
            const clone = item.cloneNode(true) as HTMLElement;
            container.appendChild(clone);
            return clone;
        });
        setClones(newClones);

        return () => {
            newClones.forEach(clone => container.removeChild(clone));
        };
    }, [tools]);

    useEffect(() => {
        if (!containerRef.current || items.length === 0) return;

        let progress = 0;
        const container = containerRef.current;
        const containerWidth = container.scrollWidth / 2;
        const duration = containerWidth / speed;

        const animate = () => {
            progress += (1 / (duration * 60));
            if (progress >= 1) {
                progress = 0;
                gsap.set(container, { x: 0 });
            } else {
                gsap.set(container, { x: -progress * containerWidth });
            }
            requestRef.current = requestAnimationFrame(animate);
        };

        requestRef.current = requestAnimationFrame(animate);

        return () => {
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
            }
        };
    }, [items, speed]);

    return (
        <div className="relative overflow-hidden py-2">
            <div ref={containerRef} className="flex items-center gap-6 w-max">
                {tools.map((tool, index) => (
                    <div
                        key={index}
                        className="tool-item flex items-center gap-2"
                    >
                        <span className="text-xl">
                            {toolIconMap[tool] || (
                                <span className="w-7 h-7 flex items-center justify-center bg-white/10 rounded-full text-white font-bold">
                                    {tool[0]}
                                </span>
                            )}
                        </span>
                        <span className="text-white text-xs md:text-sm">{tool}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};