/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useGetReviewQuery } from "@/redux/service/auth/review/reviewApi";

function TestimonialCard({
  testimonial,
  onSeeMore,
}: {
  testimonial: any;
  onSeeMore: (t: any) => void;
}) {
  const hasImage = testimonial.imageUrl && testimonial.imageUrl !== "";

  const words = testimonial.review?.split(" ") || [];
  const shortReview = words.slice(0, 50).join(" ");
  const isLong = words.length > 50;

  return (
  <div className="bg-slate-800/50 border flex flex-col justify-between  border-slate-700 rounded-xl p-4 sm:p-6 md:p-8 w-[220px] sm:w-[260px] md:w-[300px] lg:w-[340px] xl:w-[380px] mx-2 sm:mx-3 md:mx-4 flex-shrink-0 text-justify h-[435px] sm:h-[500px] lg:h-[435px]">

      <p className="text-gray-300 text-xs sm:text-sm  lg:text-[15px] leading-relaxed mb-2">
        {shortReview}
        {isLong && "..."}
      </p>

      {isLong && (
        <button
          onClick={() => onSeeMore(testimonial)}
          className="text-[#4DD0FF] hover:text-[#FF00A8] text-xs sm:text-sm font-semibold text-start mb-4"
        >
          See more
        </button>
      )}

      <div className="flex items-center gap-3 ">
        <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center bg-gradient-to-r from-[#4DD0FF] to-[#FF00A8]">
          {hasImage ? (
            <Image
              src={testimonial.imageUrl}
              alt={testimonial.clientName}
              width={64}
              height={64}
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-slate-800">
              <span className="text-white font-bold text-lg md:text-xl">
                {testimonial.clientName?.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
        </div>

        <div className="min-w-0">
          <h4 className="bg-gradient-to-r from-[#4DD0FF] to-[#FF00A8] bg-clip-text text-transparent font-semibold text-xs sm:text-sm md:text-base lg:text-lg truncate">
            {testimonial.clientName}
          </h4>
          <p className="text-white text-[10px] sm:text-xs md:text-sm lg:text-base truncate">
            {testimonial.designation} | {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
}

function Modal({
  testimonial,
  onClose,
}: {
  testimonial: any;
  onClose: () => void;
}) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (testimonial) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [testimonial]);

  // Close modal on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    if (testimonial) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [testimonial, onClose]);

  if (!testimonial) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div
        ref={modalRef}
        className="relative bg-slate-900 text-white shadow-xl w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-2xl p-6 overflow-y-auto rounded-none sm:rounded-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white"
        >
          <X size={24} />
        </button>

        <div className="flex items-center gap-4 mb-4">
          {testimonial.imageUrl ? (
            <Image
              src={testimonial.imageUrl}
              alt={testimonial.clientName}
              width={64}
              height={64}
              className="rounded-full object-cover w-16 h-16"
            />
          ) : (
            <div className="w-16 h-16 rounded-full flex items-center justify-center bg-slate-700">
              <span className="text-xl font-bold">
                {testimonial.clientName?.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          <div>
            <h3 className="text-lg font-semibold">{testimonial.clientName}</h3>
            <p className="text-sm text-gray-300">
              {testimonial.designation} | {testimonial.company}
            </p>
          </div>
        </div>

        <p className="text-gray-200 leading-relaxed whitespace-pre-line">
          {testimonial.review}
        </p>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { data, isLoading, error } = useGetReviewQuery({});
  const testimonials = data?.data || [];

  const [selectedTestimonial, setSelectedTestimonial] = useState<any>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (isLoading)
    return <p className="text-white text-center">Loading testimonials...</p>;
  if (error)
    return (
      <p className="text-red-500 text-center">Failed to load testimonials.</p>
    );

  return (
    <section
      id="testimonials"
      className="relative grid grid-cols-1 px-4 sm:px-6 py-12 sm:py-16 lg:px-12 lg:py-24 bg-transparent overflow-hidden"
    >
      <div>
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <p className="bg-gradient-to-t from-[#4DD0FF] to-[#FF00A8] bg-clip-text text-transparent text-xs sm:text-sm md:text-base lg:text-lg font-medium tracking-wider uppercase mb-2 sm:mb-3 md:mb-4">
            TESTIMONIALS
          </p>
          <h2 className="text-3xl sm:text-3xl md:text-3xl lg:text-4xl  font-bold text-white leading-tight sm:leading-snug">
            What our clients say
          </h2>
        </div>

        {/* Marquee for desktop */}
        <div className="hidden lg:block space-y-6">
          <Marquee speed={30} gradient={false} pauseOnHover className="mb-3">
            {testimonials.map((testimonial: any, index: number) => (
              <TestimonialCard
                key={testimonial.id || index}
                testimonial={testimonial}
                onSeeMore={setSelectedTestimonial}
              />
            ))}
          </Marquee>

          <Marquee
            speed={30}
            gradient={false}
            direction="right"
            pauseOnHover
          >
            {testimonials.map((testimonial: any, index: number) => (
              <TestimonialCard
                key={`row2-${testimonial.id || index}`}
                testimonial={testimonial}
                onSeeMore={setSelectedTestimonial}
              />
            ))}
          </Marquee>
        </div>

        {/* Horizontal scroll for mobile & tablet */}
        <div className="lg:hidden">
          <div className="relative">
            <div
              ref={scrollRef}
              className="flex gap-4 sm:gap-6 snap-x snap-mandatory px-1 overflow-x-auto scrollbar-hide"
            >
              {testimonials.map((testimonial: any, index: number) => (
                <div key={`scroll-${testimonial.id || index}`} className="snap-center">
                  <TestimonialCard
                    testimonial={testimonial}
                    onSeeMore={setSelectedTestimonial}
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-4 mt-4">
              <button
                onClick={() => scroll("left")}
                className="p-2 bg-slate-700 rounded-full text-white hover:bg-slate-600 transition"
              >
                <ChevronLeft />
              </button>
              <button
                onClick={() => scroll("right")}
                className="p-2 bg-slate-700 rounded-full text-white hover:bg-slate-600 transition"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Modal
        testimonial={selectedTestimonial}
        onClose={() => setSelectedTestimonial(null)}
      />
    </section>
  );
}
