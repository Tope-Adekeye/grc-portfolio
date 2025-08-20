"use client";

import React from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/components/ui/carousel";
import Image from "next/image";
import Link from "next/link";

interface GalleryHoverCarouselItem {
  id: string;
  title: string;
  summary: string;
  url: string;
  image: string;
}

function TopNavigation() {
  const { index, setIndex, itemsCount } = useCarousel();
  return (
    <div className="mb-4 flex w-full justify-end gap-2">
      <Button
        variant="outline"
        size="icon"
        onClick={() => index > 0 && setIndex(index - 1)}
        disabled={index === 0}
        className="h-10 w-10 rounded-full"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={() => index < itemsCount - 1 && setIndex(index + 1)}
        disabled={index + 1 === itemsCount}
        className="h-10 w-10 rounded-full"
        aria-label="Next slide"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}

export default function GalleryHoverCarousel({
  heading = "Featured Resources",
  demoUrl = "#",
  items = [
    {
      id: "item-1",
      title: "NIST Cybersecurity Framework 2.0",
      summary:
        "Core, tiers, and profiles for building risk-based cybersecurity programs across enterprises.",
      url: "https://www.nist.gov/cyberframework",
      image:
        "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: "item-2",
      title: "NIST AI Risk Management Framework",
      summary:
        "Practical guidance to map, measure, manage, and govern AI risks across the lifecycle.",
      url: "https://www.nist.gov/itl/ai-risk-management-framework",
      image:
        "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: "item-3",
      title: "ISO/IEC 27001:2022 Overview",
      summary:
        "ISMS requirements and certification pathway for modern organizations.",
      url: "https://www.iso.org/standard/27001.html",
      image:
        "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: "item-4",
      title: "HITRUST CSF",
      summary:
        "Healthcare-aligned controls and certification mapped to multiple frameworks.",
      url: "https://hitrustalliance.net/",
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: "item-5",
      title: "SOC 2 Trust Services Criteria",
      summary:
        "Security, availability, processing integrity, confidentiality, and privacy.",
      url: "https://www.aicpa.org/resources/article/trust-services-criteria",
        image: "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=1200&auto=format&fit=crop", // <-- your Unsplash image
    },
  ],
}: {
  heading?: string;
  demoUrl?: string;
  items?: GalleryHoverCarouselItem[];
}) {
  return (
    <div className="w-full">
      <div className="relative w-full">
        <Carousel className="relative w-full">
          <TopNavigation />
          <CarouselContent className="w-full">
            {items.map((item) => (
              <CarouselItem
                key={item.id}
                className="px-2 md:px-3 md:max-w-[350px]"
              >
                <Link
                  href={item.url}
                  className="group block relative w-full h-[300px] md:h-[350px]"
                >
                  <Card className="overflow-hidden rounded-xl h-full w-full rounded-3xl">
                    <div className="relative h-full w-full transition-all duration-500 group-hover:h-1/2">
                      <Image
                        width={400}
                        height={300}
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-center"
                      />
                      <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>

                    <div className="absolute bottom-0 left-0 w-full px-4 transition-all duration-500 group-hover:h-1/2 group-hover:flex flex-col justify-center bg-background/95 backdrop-blur-sm opacity-0 group-hover:opacity-100">
                      <h3 className="text-lg font-medium md:text-xl">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm md:text-base line-clamp-2">
                        {item.summary}
                      </p>
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute bottom-2 right-2 border border-gray-200 dark:border-gray-800 hover:-rotate-45 transition-all duration-500 rounded-full mt-2 px-0 flex items-center gap-1 text-primary hover:text-primary/80"
                        aria-label={`Open ${item.title}`}
                      >
                        <ArrowRight className="size-4" />
                      </Button>
                    </div>
                  </Card>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
}
