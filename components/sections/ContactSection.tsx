"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Instagram, Mail, Phone } from "lucide-react";

const contactLinks = [
  {
    label: "Phone / WhatsApp",
    value: "0838 2091 7499",
    href: "tel:+6283820917499",
    icon: Phone,
  },
  {
    label: "Email",
    value: "baetulpadla@gmail.com",
    href: "mailto:baetulpadla@gmail.com",
    icon: Mail,
  },
  {
    label: "Instagram",
    value: "@urcharmingmann",
    href: "https://instagram.com/urcharmingmann",
    icon: Instagram,
  },
];

export function ContactSection() {
  const posterRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(posterRef, { once: false, amount: 0.1 });
  const { scrollYProgress } = useScroll({
    target: posterRef,
    offset: ["start end", "end start"],
  });
  const shapeY = useTransform(scrollYProgress, [0, 1], [48, -48]);
  const shapeScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.86, 1.08, 0.94]);
  const shapeRotate = useTransform(scrollYProgress, [0, 1], [-9, 10]);

  return (
    <motion.section
      ref={posterRef}
      id="contact"
      className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20"
    >
      <div className="contact-poster relative isolate overflow-hidden rounded-[30px] border border-white/10 px-4 pb-5 pt-3 shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:px-8 sm:pb-8 sm:pt-5">
        <motion.div
          aria-hidden="true"
          className="contact-shape pointer-events-none absolute -right-24 top-[28%] -z-10 h-64 w-64 rounded-full sm:h-[26rem] sm:w-[26rem]"
          style={reduceMotion ? undefined : { y: shapeY, scale: shapeScale, rotate: shapeRotate }}
        />

        <div aria-hidden="true" className="contact-ribbon contact-ribbon-red -mx-6 mb-2 sm:-mx-10">
          <div className={`contact-ribbon-track ${isInView && !reduceMotion ? "contact-ribbon-moving" : ""}`}>
            <span>BAETUL FADLA / CONTACT&nbsp;&nbsp;&nbsp; BAETUL FADLA / CONTACT&nbsp;&nbsp;&nbsp;</span>
            <span>BAETUL FADLA / CONTACT&nbsp;&nbsp;&nbsp; BAETUL FADLA / CONTACT&nbsp;&nbsp;&nbsp;</span>
          </div>
        </div>

        <div aria-hidden="true" className="contact-ribbon contact-ribbon-black -mx-7 mb-7 sm:-mx-11">
          <div className={`contact-ribbon-track contact-ribbon-reverse ${isInView && !reduceMotion ? "contact-ribbon-moving" : ""}`}>
            <span>EMAIL&nbsp;&nbsp;&nbsp; WHATSAPP&nbsp;&nbsp;&nbsp; INSTAGRAM&nbsp;&nbsp;&nbsp; EMAIL&nbsp;&nbsp;&nbsp;</span>
            <span>EMAIL&nbsp;&nbsp;&nbsp; WHATSAPP&nbsp;&nbsp;&nbsp; INSTAGRAM&nbsp;&nbsp;&nbsp; EMAIL&nbsp;&nbsp;&nbsp;</span>
          </div>
        </div>

        <div className="contact-wrap-rail relative z-10 grid gap-7 lg:grid-cols-[54px_1fr_0.72fr] lg:items-end lg:gap-8">
          <div aria-hidden="true" className="contact-side-label hidden h-full items-center justify-center lg:flex">
            <span>2026 WRAPPED</span>
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-white/75 sm:text-xs">
              BAETUL FADLA / JAKARTA
            </p>
            <h2 className="mt-2 font-display text-[clamp(3.7rem,12vw,8rem)] font-black leading-[0.82] tracking-[-0.045em] text-white sm:mt-4">
              LET&#39;S<br />CONNECT
            </h2>
            <p className="mt-5 max-w-lg font-body text-sm font-medium leading-relaxed text-white/80 sm:text-base">
              For project inquiries or collaborations, get in touch.
            </p>
          </div>

          <div className="contact-profile-card relative mx-auto w-full max-w-[390px] rotate-1 overflow-hidden rounded-[26px] border border-white/25 p-2 shadow-[0_20px_45px_rgba(9,6,40,0.42)] lg:mb-1">
            <div className="aspect-[4/3] overflow-hidden rounded-[20px] bg-[#17152B]">
              <img
                src="/assets/profile/avatar.jpeg"
                alt="Baetul Fadla"
                className="h-full w-full object-cover object-center saturate-[0.8] contrast-110"
              />
            </div>
            <div className="flex items-center justify-between gap-2 px-1 pb-1 pt-2 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-white/80 sm:text-[10px]">
              <span>Design / Web / Games</span>
              <span>18 / Jakarta</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-8 grid gap-2.5 sm:grid-cols-3 sm:gap-3">
          {contactLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.label === "Instagram" ? "_blank" : undefined}
              rel={item.label === "Instagram" ? "noopener noreferrer" : undefined}
              className="contact-link group flex min-w-0 items-center gap-3 rounded-2xl border border-white/20 bg-[#17152B]/55 px-3.5 py-3 text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#A8F0A0]/70 hover:bg-[#242047]/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8F0A0] sm:px-4 sm:py-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#A8F0A0] text-[#17152B]">
                <item.icon className="h-4 w-4" strokeWidth={2.4} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-white/55">{item.label}</span>
                <span className="mt-0.5 block truncate font-body text-xs font-extrabold sm:text-sm">{item.value}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
