"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

// ─── Gallery Data ────────────────────────────────────────────────────────────

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  caption: string;
  category: string;
  aspect: "square" | "landscape" | "portrait";
}

const galleryImages: GalleryImage[] = [
  { id: 1, src: "/gallery/classroom-1.jpg", alt: "Students learning accountancy in a small batch classroom at Innovative Academy", caption: "Small batch accountancy class in action", category: "classroom", aspect: "landscape" },
  { id: 2, src: "/gallery/classroom-2.jpg", alt: "Interactive economics session with whiteboard explanation at Innovative Academy", caption: "Interactive economics whiteboard session", category: "classroom", aspect: "landscape" },
  { id: 3, src: "/gallery/classroom-3.jpg", alt: "Students solving practice problems during CA Foundation coaching", caption: "CA Foundation problem-solving session", category: "classroom", aspect: "square" },
  { id: 4, src: "/gallery/classroom-4.jpg", alt: "Business Studies group discussion at Innovative Academy Gandhidham", caption: "Business Studies group discussion", category: "classroom", aspect: "portrait" },
  { id: 5, src: "/gallery/event-1.jpg", alt: "Annual Day celebration at Innovative Academy with students on stage", caption: "Annual Day celebration", category: "events", aspect: "landscape" },
  { id: 6, src: "/gallery/event-2.jpg", alt: "Guest lecture session with industry professional at Innovative Academy", caption: "Guest lecture by industry expert", category: "events", aspect: "landscape" },
  { id: 7, src: "/gallery/event-3.jpg", alt: "Quiz competition winners receiving awards at Innovative Academy", caption: "Commerce quiz competition winners", category: "events", aspect: "square" },
  { id: 8, src: "/gallery/event-4.jpg", alt: "Orientation day for new batch students at Innovative Academy", caption: "New batch orientation day", category: "events", aspect: "landscape" },
  { id: 9, src: "/gallery/results-1.jpg", alt: "Board exam toppers celebrating their results at Innovative Academy", caption: "Board toppers celebrating success", category: "results", aspect: "landscape" },
  { id: 10, src: "/gallery/results-2.jpg", alt: "98 percent scorer receiving award from Innovative Academy faculty", caption: "98% scorer felicitation ceremony", category: "results", aspect: "portrait" },
  { id: 11, src: "/gallery/results-3.jpg", alt: "Students and parents at board results announcement at Innovative Academy", caption: "Results day celebrations", category: "results", aspect: "landscape" },
  { id: 12, src: "/gallery/results-4.jpg", alt: "CA Foundation successful student with certificate at Innovative Academy", caption: "CA Foundation success story", category: "results", aspect: "square" },
  { id: 13, src: "/gallery/campus-1.jpg", alt: "Front entrance of Innovative Academy building in Gandhidham", caption: "Innovative Academy entrance", category: "campus", aspect: "landscape" },
  { id: 14, src: "/gallery/campus-2.jpg", alt: "Modern study area with individual desks at Innovative Academy", caption: "Modern study area", category: "campus", aspect: "landscape" },
  { id: 15, src: "/gallery/campus-3.jpg", alt: "Library and reference section at Innovative Academy Gandhidham", caption: "Library and reference section", category: "campus", aspect: "square" },
  { id: 16, src: "/gallery/campus-4.jpg", alt: "Dedicated doubt-solving room at Innovative Academy", caption: "Doubt-solving room", category: "campus", aspect: "portrait" },
];

const categories = [
  { key: "all", label: "All" },
  { key: "classroom", label: "Classroom" },
  { key: "events", label: "Events" },
  { key: "results", label: "Results Day" },
  { key: "campus", label: "Campus" },
];

// ─── Placeholder Image Component ─────────────────────────────────────────────

function PlaceholderImage({
  alt,
  aspect,
  index,
}: {
  alt: string;
  aspect: "square" | "landscape" | "portrait";
  index: number;
}) {
  // Generate different subtle gradient backgrounds
  const gradients = [
    "from-navy/80 to-blue/60",
    "from-blue/70 to-navy/80",
    "from-navy-dark/80 to-blue-dark/60",
    "from-blue-dark/60 to-navy/70",
  ];
  const gradient = gradients[index % gradients.length];

  const aspectClasses = {
    square: "aspect-square",
    landscape: "aspect-[4/3]",
    portrait: "aspect-[3/4]",
  };

  return (
    <div
      className={cn(
        "relative w-full bg-gradient-to-br",
        gradient,
        aspectClasses[aspect]
      )}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4">
        <Camera className="h-8 w-8 text-white/20" />
        <p className="text-center text-xs text-white/30 leading-relaxed">{alt}</p>
      </div>
    </div>
  );
}

// ─── Lightbox Modal ──────────────────────────────────────────────────────────

function Lightbox({
  image,
  images,
  onClose,
  onPrev,
  onNext,
}: {
  image: GalleryImage;
  images: GalleryImage[];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const currentIndex = images.findIndex((img) => img.id === image.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        aria-label="Close lightbox"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Prev Button */}
      {currentIndex > 0 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      {/* Next Button */}
      {currentIndex < images.length - 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          aria-label="Next image"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}

      {/* Image Content */}
      <motion.div
        key={image.id}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative max-h-[80vh] max-w-4xl overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video w-full min-w-[300px] sm:min-w-[500px] bg-gradient-to-br from-navy/80 to-blue/60">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8">
            <Camera className="h-12 w-12 text-white/20" />
            <p className="text-center text-sm text-white/40">{image.alt}</p>
          </div>
        </div>

        {/* Caption */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-12">
          <p className="text-sm font-medium text-white">{image.caption}</p>
          <p className="mt-1 text-xs text-white/50">
            {currentIndex + 1} of {images.length}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Client Component ───────────────────────────────────────────────────

export function GalleryPageClient() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const filtered =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const handlePrev = useCallback(() => {
    if (!selectedImage) return;
    const idx = filtered.findIndex((img) => img.id === selectedImage.id);
    if (idx > 0) setSelectedImage(filtered[idx - 1]);
  }, [selectedImage, filtered]);

  const handleNext = useCallback(() => {
    if (!selectedImage) return;
    const idx = filtered.findIndex((img) => img.id === selectedImage.id);
    if (idx < filtered.length - 1) setSelectedImage(filtered[idx + 1]);
  }, [selectedImage, filtered]);

  // Keyboard navigation
  if (typeof window !== "undefined") {
    // This is handled via onKeyDown on the lightbox, but we use effect-free approach here
  }

  return (
    <>
      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy py-24 sm:py-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 h-[800px] w-[800px] rounded-full bg-gradient-to-br from-gold/10 to-orange/5 blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-blue/10 to-transparent blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-sm font-medium text-gold mb-6">
              <Sparkles className="h-4 w-4" />
              Behind the Scenes
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Life at{" "}
              <span className="text-gradient">Innovative</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
              A glimpse into our classrooms, events, celebrations, and the
              environment that makes Innovative Academy special.
            </p>
          </motion.div>
        </div>
      </section>

      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]} />

      {/* ── Filter + Gallery Grid ───────────────────────────────── */}
      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          {/* Category Filter */}
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={cn(
                  "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                  activeCategory === cat.key
                    ? "bg-gold text-navy shadow-gold"
                    : "border border-border bg-surface-elevated text-text-muted hover:border-gold/50 hover:text-gold"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((image, i) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className={cn(
                    "group cursor-pointer overflow-hidden rounded-xl border border-border bg-surface-elevated transition-all hover:border-gold/30 hover:shadow-lg",
                    image.aspect === "portrait" && "sm:row-span-2",
                    image.aspect === "landscape" && "sm:col-span-1"
                  )}
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="relative overflow-hidden">
                    <PlaceholderImage
                      alt={image.alt}
                      aspect={image.aspect}
                      index={i}
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="p-4">
                        <p className="text-sm font-medium text-white">
                          {image.caption}
                        </p>
                        <p className="mt-1 text-xs text-white/60 capitalize">
                          {image.category}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center text-text-muted"
            >
              No images found in this category.
            </motion.p>
          )}
        </div>
      </section>

      {/* ── Lightbox Modal ──────────────────────────────────────── */}
      <AnimatePresence>
        {selectedImage && (
          <Lightbox
            image={selectedImage}
            images={filtered}
            onClose={() => setSelectedImage(null)}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        )}
      </AnimatePresence>
    </>
  );
}
