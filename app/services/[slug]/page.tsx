"use client";
import React from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  Focus,
  Camera,
  Image as LucideImage,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { allProjects } from "@/components/data";

const serviceData = {
  development: {
    title: "Web Development",
    subtitle: "Scalable. Fast. Secure.",
    description:
      "We build custom digital solutions that don't just look good—they perform. From high-conversion landing pages to complex web applications.",
    process: [
      "Discovery Call",
      "System Architecture",
      "Development Sprint",
      "QA & Launch",
    ],
    benefits: [
      "SEO & Performance optimized",
      "Mobile-first responsive design",
      "Clean, maintainable codebase",
    ],
  },
  design: {
    title: "Brand Design",
    subtitle: "Visuals that tell stories.",
    description:
      "Your brand is more than a logo. It's the emotional connection your customers have with your business. We craft identities that last.",
    process: [
      "Market Research",
      "Concept Moodboards",
      "Visual Identity",
      "Brand Guidelines",
    ],
    benefits: [
      "Unique, non-templated designs",
      "Strategic color psychology",
      "Scalable vector assets",
    ],
  },
  photography: {
    title: "Photography",
    subtitle: "Capturing the essence.",
    description:
      "Specializing in event and personal photography where lighting and mood tell the story that words can't capture.",
    process: [
      "Consultation",
      "On-site Shoot",
      "Selection Gallery",
      "Professional Retouching",
    ],
    benefits: [
      "High-resolution delivery",
      "Quick turnaround times",
      "Artistic direction included",
    ],
  },
};

const ServicePage = () => {
  const params = useParams();
  const slug = params.slug as keyof typeof serviceData;
  const content = serviceData[slug];

  const isPhotography = slug === "photography";

  if (!content)
    return (
      <div className="pt-32 text-center font-mono">
        404 // Service Not Found
      </div>
    );

  const relatedProjects = allProjects.filter((p) => p.category === slug);

  return (
    <div
      className={`min-h-screen pt-24 transition-colors duration-700 ${isPhotography ? "bg-black" : "bg-brand-black"}`}
    >
      {/* 1. Hero Section */}
      <section className="relative py-20 overflow-hidden border-b border-brand-border/50">
        {!isPhotography && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-full h-full opacity-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-accent/40 via-transparent to-transparent blur-3xl" />
          </div>
        )}

        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <span
              className={`font-bold uppercase tracking-[0.3em] text-xs mb-4 block ${isPhotography ? "text-slate-500" : "text-brand-accent"}`}
            >
              {content.subtitle}
            </span>
            <h1
              className={`text-6xl md:text-9xl font-bold tracking-tighter mb-8 ${isPhotography ? "italic font-serif" : ""}`}
            >
              {content.title}
            </h1>
            <p className="text-xl text-brand-gray leading-relaxed max-w-2xl italic">
              {content.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Main Content Area */}
      {isPhotography ? (
        <section className="py-24 container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Photography</h2>
            <p className="text-brand-gray text-xl leading-relaxed">
              Specializing in event and personal photography where lighting and
              mood tell the story that words can't capture.
            </p>
          </div>

          <div className="mb-24">
            <div className="flex justify-between items-end mb-8">
              <h3 className="text-2xl font-bold">The Philosophy</h3>
              <span className="text-brand-gray text-sm italic">
                Our Approach to the Craft
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-8 bg-neutral-900/30 rounded-3xl border border-brand-border flex flex-col h-full">
                <div className="h-12 w-12 rounded-full bg-brand-border/30 flex items-center justify-center mb-6 text-brand-accent font-bold">
                  01
                </div>
                <h4 className="text-lg font-bold text-white mb-3">
                  Chasing Light
                </h4>
                <p className="text-brand-gray text-sm leading-relaxed flex-grow">
                  We use light to sculpt emotion. Whether utilizing natural sun
                  flares or intentional shadows, lighting is the foundation of
                  our cinematic aesthetic.
                </p>
              </div>

              <div className="p-8 bg-neutral-900/30 rounded-3xl border border-brand-border flex flex-col h-full">
                <div className="h-12 w-12 rounded-full bg-brand-border/30 flex items-center justify-center mb-6 text-brand-accent font-bold">
                  02
                </div>
                <h4 className="text-lg font-bold text-white mb-3">
                  Unstaged Authenticity
                </h4>
                <p className="text-brand-gray text-sm leading-relaxed flex-grow">
                  The best moments happen in the in-between. We prioritize
                  candid, organic interactions over stiff poses, ensuring your
                  final gallery feels genuine and alive.
                </p>
              </div>

              <div className="p-8 bg-neutral-900/30 rounded-3xl border border-brand-border flex flex-col h-full">
                <div className="h-12 w-12 rounded-full bg-brand-border/30 flex items-center justify-center mb-6 text-brand-accent font-bold">
                  03
                </div>
                <h4 className="text-lg font-bold text-white mb-3">
                  Intentional Mood
                </h4>
                <p className="text-brand-gray text-sm leading-relaxed flex-grow">
                  Every project has a unique atmosphere. From the way we shoot
                  to our meticulous color-grading process in post-production, we
                  ensure the final aesthetic perfectly matches the narrative.
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-end mb-8">
              <h3 className="text-2xl font-bold">Areas of Focus</h3>
              <span className="text-brand-gray text-sm italic">
                Specialized Services
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="group p-8 md:p-10 bg-neutral-900/50 rounded-3xl border border-brand-border hover:bg-neutral-900 transition-colors duration-300">
                <h4 className="text-2xl font-bold text-white mb-4">
                  Event Coverage
                </h4>
                <p className="text-brand-gray mb-6 leading-relaxed">
                  Documenting the energy, scale, and intimate details of live
                  engagements. We operate seamlessly in the background to
                  capture the true atmosphere of your events without disrupting
                  the experience.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center text-sm text-brand-gray">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mr-3"></span>
                    Corporate & Brand Activations
                  </li>
                  <li className="flex items-center text-sm text-brand-gray">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mr-3"></span>
                    Private Celebrations
                  </li>
                  <li className="flex items-center text-sm text-brand-gray">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mr-3"></span>
                    Documentary-Style Summaries
                  </li>
                </ul>
              </div>

              <div className="group p-8 md:p-10 bg-neutral-900/50 rounded-3xl border border-brand-border hover:bg-neutral-900 transition-colors duration-300">
                <h4 className="text-2xl font-bold text-white mb-4">
                  Personal & Portrait
                </h4>
                <p className="text-brand-gray mb-6 leading-relaxed">
                  Creating striking visual identities for individuals. Whether
                  for a professional rebrand, personal milestones, or creative
                  expression, we build environments where you feel confident and
                  authentic.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center text-sm text-brand-gray">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mr-3"></span>
                    Lifestyle & Editorial Portraits
                  </li>
                  <li className="flex items-center text-sm text-brand-gray">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mr-3"></span>
                    Professional Branding
                  </li>
                  <li className="flex items-center text-sm text-brand-gray">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mr-3"></span>
                    Creative Direction & Styling Support
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="py-24 container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-3xl font-bold mb-12">The Process</h2>
              <div className="space-y-8">
                {content.process.map((step, i) => (
                  <div key={i} className="flex gap-6 items-center group">
                    <span className="text-4xl font-black text-brand-border group-hover:text-brand-accent transition-colors duration-300">
                      0{i + 1}
                    </span>
                    <div className="h-[1px] flex-1 bg-brand-border" />
                    <h3 className="text-xl font-medium">{step}</h3>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-brand-border/20 rounded-[3rem] p-10 md:p-16 border border-brand-border">
              <h2 className="text-3xl font-bold mb-8">What You Get</h2>
              <ul className="space-y-6">
                {content.benefits.map((benefit, i) => (
                  <li key={i} className="flex gap-4 items-start">
                    <CheckCircle2
                      className="text-brand-accent shrink-0"
                      size={24}
                    />
                    <span className="text-lg text-brand-gray">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 2.5 Related Work Section */}
      <section
        className={`py-24 ${isPhotography ? "bg-black" : "bg-neutral-900/30"}`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Related Projects</h2>
              <p className="text-brand-gray">
                Recent work delivered in {content.title}.
              </p>
            </div>
            {/* Remove the comment below if you want to add a link to view all projects in the future. */}
            {/* <Link
              href="/portfolio"
              className="text-brand-accent hover:underline font-medium"
            >
              View all projects
            </Link> */}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedProjects.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-brand-border border border-brand-border">
                  <div className="absolute inset-0 bg-neutral-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={600}
                      height={600}
                      className="w-full object-cover h-full object-top"
                    ></Image>
                    {/* <span className="text-brand-gray/20 font-bold uppercase tracking-widest italic">
                      Project Preview
                    </span> */}
                  </div>
                </div>
                <h3 className="mt-6 text-xl font-bold">{project.title}</h3>
                <p className="text-brand-gray text-sm uppercase tracking-tighter mt-1">
                  {project.category}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CTA Section */}
      <section className="container mx-auto px-4 md:px-6 pb-24">
        <div
          className={`relative rounded-[3rem] overflow-hidden p-12 md:p-24 text-center ${isPhotography ? "bg-white text-black" : "bg-brand-accent text-brand-black"}`}
        >
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">
              {isPhotography
                ? "Ready to book a session?"
                : `Elevate your ${content.title}.`}
            </h2>
            <Link
              href="/contact"
              className={`inline-flex items-center gap-3 px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform ${isPhotography ? "bg-black text-white" : "bg-brand-black text-white"}`}
            >
              {isPhotography ? "Check Availability" : "Get Started"}{" "}
              <ArrowRight size={20} />
            </Link>
          </div>
          {!isPhotography && (
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20" />
          )}
        </div>
      </section>
    </div>
  );
};

export default ServicePage;
