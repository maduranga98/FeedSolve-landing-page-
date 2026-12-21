"use client";

import { useMemo, useState } from "react";
import { POSTS_PER_PAGE } from "./constants";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsletterForm from "@/components/NewsletterForm";
import {
 ArrowRight, BookOpen, Star, Search, ChevronLeft, ChevronRight,
 MessageCircle, ArrowDown, XCircle,
} from "lucide-react";

/** Minimal per-post data the hub needs; the full post never reaches the client. */
export type HubPost = {
 id: number;
 title: string;
 slug: string;
 description: string;
 datePublished: string;
 /** Optional overrides, set for posts that come from the Bunzy CMS. */
 cat?: string;
 tagLabel?: string;
 author?: string;
 readTime?: string;
};

const categories = [
 { id: "all", label: "All Posts" },
 { id: "operations", label: "Operations" },
 { id: "qr", label: "QR Codes" },
 { id: "guides", label: "Guides" },
 { id: "product", label: "Product" },
 { id: "comparison", label: "Comparison" },
];

const excerpts: Record<number, string> = {
 1: "The percentage of complaints your team actually resolves - and why tracking it matters more than NPS.",
 2: "Collect feedback via QR code without requiring login. Here's how to set one up in minutes.",
 3: "Replace WhatsApp threads with a structured supplier feedback tool - with QR boards and resolution tracking.",
 4: "Give guests a QR code to report issues instantly, and resolve them before they become public reviews.",
 5: "Replace the physical suggestion box with a digital version that includes tracking codes and a resolution workflow.",
 6: "Give residents a QR code to submit maintenance requests - and track every issue to resolution.",
 7: "Requiring registration before submission puts people off. Here's what to use instead.",
 8: "A 5-stage Kanban model that moves complaints from received to resolved with full accountability.",
 9: "One is a survey builder, the other is a feedback resolution platform. See which fits your use case.",
 10: "Close channel blind spots with structured distributor feedback - tracking codes and resolution workflow built in.",
 32: "Give diners a private table QR channel to report problems during service - and fix them before they become Google reviews.",
 33: "Give every branch its own feedback board and HQ one dashboard - and spot the weak location in days, not quarters.",
 34: "Franchisees run their own boards, the franchisor sees resolution rates across every unit - brand protection without micromanagement.",
 35: "Scripts by complaint type, a recovery sequence for the floor team, and a logging habit that fixes root causes.",
 36: "The paper comment card died with the pen. Here's the QR version - three fields, a tracking code, and a closed loop.",
};

const postVisuals: Record<number, {
 cat: string;
 imgBg: string;
 img: React.ReactNode;
 tagLabel: string;
 tagStyle: { background: string; color: string };
 avatarBg: string;
 avatarInitials: string;
 author: string;
 date: string;
 readTime: string;
}> = {
 1: {
  cat: "operations",
  imgBg: "linear-gradient(135deg,#E8F4F8 0%,#C8E6C9 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="12" y="20" width="56" height="40" rx="6" fill="white" opacity="0.9" />
    <rect x="20" y="30" width="16" height="4" rx="2" fill="#3A8FA5" />
    <rect x="20" y="38" width="24" height="3" rx="1.5" fill="#7A94AD" />
    <rect x="20" y="44" width="20" height="3" rx="1.5" fill="#7A94AD" />
    <rect x="50" y="28" width="10" height="10" rx="3" fill="#3A8FA5" />
    <path d="M52 33l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
   </svg>
  ),
  tagLabel: "Operations",
  tagStyle: { background: "var(--teal-pale)", color: "var(--teal-text)" },
  avatarBg: "var(--navy)",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Apr 25, 2026",
  readTime: "5 min",
 },
 2: {
  cat: "qr",
  imgBg: "linear-gradient(135deg,#EEF2FF 0%,#E8F4F8 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="14" y="14" width="22" height="22" rx="3" fill="#1E3557" opacity="0.8" />
    <rect x="18" y="18" width="14" height="14" rx="2" fill="white" />
    <rect x="21" y="21" width="8" height="8" rx="1" fill="#3A8FA5" />
    <rect x="44" y="14" width="22" height="22" rx="3" fill="#1E3557" opacity="0.8" />
    <rect x="48" y="18" width="14" height="14" rx="2" fill="white" />
    <rect x="51" y="21" width="8" height="8" rx="1" fill="#3A8FA5" />
    <rect x="14" y="44" width="22" height="22" rx="3" fill="#1E3557" opacity="0.8" />
    <rect x="18" y="48" width="14" height="14" rx="2" fill="white" />
    <rect x="21" y="51" width="8" height="8" rx="1" fill="#3A8FA5" />
    <rect x="44" y="44" width="6" height="6" rx="1" fill="#3A8FA5" opacity="0.7" />
    <rect x="54" y="44" width="6" height="6" rx="1" fill="#1E3557" opacity="0.7" />
    <rect x="44" y="54" width="6" height="6" rx="1" fill="#1E3557" opacity="0.7" />
    <rect x="54" y="54" width="6" height="6" rx="1" fill="#3A8FA5" opacity="0.7" />
   </svg>
  ),
  tagLabel: "QR Codes",
  tagStyle: { background: "#EEF2FF", color: "#3730A3" },
  avatarBg: "var(--teal-btn)",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Apr 22, 2026",
  readTime: "4 min",
 },
 3: {
  cat: "operations",
  imgBg: "linear-gradient(135deg,#E8F4F8 0%,#E0F2F1 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="20" y="15" width="40" height="50" rx="5" fill="white" opacity="0.9" />
    <rect x="30" y="10" width="20" height="8" rx="3" fill="#1E3557" opacity="0.6" />
    <rect x="28" y="28" width="24" height="3" rx="1.5" fill="#3A8FA5" />
    <rect x="28" y="35" width="18" height="3" rx="1.5" fill="#7A94AD" />
    <rect x="28" y="42" width="20" height="3" rx="1.5" fill="#7A94AD" />
    <circle cx="50" cy="52" r="8" fill="#3A8FA5" />
    <path d="M46 52l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
   </svg>
  ),
  tagLabel: "Operations",
  tagStyle: { background: "var(--teal-pale)", color: "var(--teal-text)" },
  avatarBg: "var(--navy)",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Apr 18, 2026",
  readTime: "4 min",
 },
 4: {
  cat: "qr",
  imgBg: "linear-gradient(135deg,#FFF8E1 0%,#FFE0B2 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="40" r="22" fill="white" opacity="0.9" />
    <circle cx="40" cy="40" r="16" fill="none" stroke="#E65100" strokeWidth="1.5" opacity="0.4" />
    <rect x="25" y="34" width="3" height="14" rx="1.5" fill="#E65100" opacity="0.7" />
    <rect x="52" y="34" width="3" height="14" rx="1.5" fill="#E65100" opacity="0.7" />
    <circle cx="40" cy="42" r="3" fill="#E65100" opacity="0.4" />
   </svg>
  ),
  tagLabel: "QR Codes",
  tagStyle: { background: "#FFF8E1", color: "#b93c00" },
  avatarBg: "#b93c00",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Apr 15, 2026",
  readTime: "4 min",
 },
 5: {
  cat: "guides",
  imgBg: "linear-gradient(135deg,#FFF8E1 0%,#FFECB3 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="15" y="25" width="50" height="35" rx="5" fill="white" opacity="0.9" />
    <rect x="15" y="25" width="50" height="10" rx="5" fill="#F57F17" opacity="0.2" />
    <rect x="25" y="40" width="20" height="3" rx="1.5" fill="#7A94AD" />
    <rect x="25" y="46" width="15" height="3" rx="1.5" fill="#7A94AD" />
    <path d="M55 35L55 50" stroke="#F57F17" strokeWidth="2" strokeLinecap="round" />
    <path d="M50 40L55 35L60 40" stroke="#F57F17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
   </svg>
  ),
  tagLabel: "Guides",
  tagStyle: { background: "#FFF8E1", color: "#b93c00" },
  avatarBg: "#b93c00",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Apr 11, 2026",
  readTime: "4 min",
 },
 6: {
  cat: "operations",
  imgBg: "linear-gradient(135deg,#E8EAF6 0%,#E8F4F8 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="20" y="20" width="40" height="45" rx="4" fill="white" opacity="0.9" />
    <rect x="26" y="26" width="8" height="8" rx="1" fill="#1E3557" opacity="0.4" />
    <rect x="38" y="26" width="8" height="8" rx="1" fill="#1E3557" opacity="0.4" />
    <rect x="26" y="38" width="8" height="8" rx="1" fill="#1E3557" opacity="0.4" />
    <rect x="38" y="38" width="8" height="8" rx="1" fill="#1E3557" opacity="0.4" />
    <rect x="32" y="52" width="16" height="13" rx="2" fill="#3A8FA5" opacity="0.5" />
   </svg>
  ),
  tagLabel: "Operations",
  tagStyle: { background: "var(--teal-pale)", color: "var(--teal-text)" },
  avatarBg: "var(--navy)",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Apr 8, 2026",
  readTime: "3 min",
 },
 7: {
  cat: "product",
  imgBg: "linear-gradient(135deg,#F3E5F5 0%,#E8EAF6 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="18" y="15" width="44" height="50" rx="5" fill="white" opacity="0.9" />
    <rect x="26" y="25" width="28" height="3" rx="1.5" fill="#7B1FA2" opacity="0.5" />
    <rect x="26" y="32" width="20" height="3" rx="1.5" fill="#7A94AD" />
    <rect x="26" y="39" width="24" height="3" rx="1.5" fill="#7A94AD" />
    <rect x="26" y="46" width="16" height="3" rx="1.5" fill="#7A94AD" />
    <circle cx="52" cy="54" r="8" fill="#7B1FA2" opacity="0.3" />
    <path d="M49 54h6M52 51v6" stroke="#7B1FA2" strokeWidth="1.5" strokeLinecap="round" />
   </svg>
  ),
  tagLabel: "Product",
  tagStyle: { background: "#F3E5F5", color: "#7B1FA2" },
  avatarBg: "#7B1FA2",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Apr 4, 2026",
  readTime: "4 min",
 },
 8: {
  cat: "guides",
  imgBg: "linear-gradient(135deg,#E8F4F8 0%,#C8E6C9 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="10" y="18" width="18" height="44" rx="4" fill="white" opacity="0.9" />
    <rect x="14" y="24" width="10" height="3" rx="1.5" fill="#E65100" opacity="0.6" />
    <rect x="14" y="30" width="10" height="6" rx="2" fill="#E65100" opacity="0.2" />
    <rect x="14" y="39" width="10" height="6" rx="2" fill="#E65100" opacity="0.2" />
    <rect x="31" y="18" width="18" height="44" rx="4" fill="white" opacity="0.9" />
    <rect x="35" y="24" width="10" height="3" rx="1.5" fill="#3A8FA5" opacity="0.6" />
    <rect x="35" y="30" width="10" height="6" rx="2" fill="#3A8FA5" opacity="0.2" />
    <rect x="52" y="18" width="18" height="44" rx="4" fill="white" opacity="0.9" />
    <rect x="56" y="24" width="10" height="3" rx="1.5" fill="#2E7D32" opacity="0.6" />
    <rect x="56" y="30" width="10" height="6" rx="2" fill="#2E7D32" opacity="0.2" />
    <rect x="56" y="39" width="10" height="6" rx="2" fill="#2E7D32" opacity="0.2" />
   </svg>
  ),
  tagLabel: "Guides",
  tagStyle: { background: "#FFF8E1", color: "#b93c00" },
  avatarBg: "#b93c00",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Apr 1, 2026",
  readTime: "5 min",
 },
 9: {
  cat: "comparison",
  imgBg: "linear-gradient(135deg,#F3E5F5 0%,#E8EAF6 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="10" y="28" width="24" height="24" rx="4" fill="white" opacity="0.9" />
    <rect x="14" y="34" width="16" height="3" rx="1.5" fill="#7B1FA2" opacity="0.5" />
    <rect x="14" y="40" width="12" height="3" rx="1.5" fill="#7A94AD" />
    <rect x="46" y="28" width="24" height="24" rx="4" fill="white" opacity="0.9" />
    <rect x="50" y="34" width="16" height="3" rx="1.5" fill="#3A8FA5" />
    <rect x="50" y="40" width="12" height="3" rx="1.5" fill="#3A8FA5" opacity="0.5" />
    <path d="M30 52L40 60L50 52" stroke="#3A8FA5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
   </svg>
  ),
  tagLabel: "Comparison",
  tagStyle: { background: "#F3E5F5", color: "#7B1FA2" },
  avatarBg: "#7B1FA2",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Mar 28, 2026",
  readTime: "3 min",
 },
 10: {
  cat: "operations",
  imgBg: "linear-gradient(135deg,#E8F4F8 0%,#E0F7FA 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="10" y="30" width="38" height="24" rx="4" fill="white" opacity="0.9" />
    <rect x="48" y="36" width="22" height="18" rx="3" fill="white" opacity="0.9" />
    <rect x="14" y="35" width="30" height="3" rx="1.5" fill="#3A8FA5" opacity="0.5" />
    <rect x="14" y="42" width="20" height="3" rx="1.5" fill="#7A94AD" />
    <circle cx="22" cy="58" r="5" fill="#1E3557" opacity="0.6" />
    <circle cx="58" cy="58" r="5" fill="#1E3557" opacity="0.6" />
   </svg>
  ),
  tagLabel: "Operations",
  tagStyle: { background: "var(--teal-pale)", color: "var(--teal-text)" },
  avatarBg: "var(--navy)",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Mar 25, 2026",
  readTime: "4 min",
 },
 32: {
  cat: "qr",
  imgBg: "linear-gradient(135deg,#FFF8E1 0%,#FFE0B2 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="14" y="40" width="52" height="8" rx="4" fill="white" opacity="0.9" />
    <rect x="24" y="48" width="4" height="16" rx="2" fill="#E65100" opacity="0.5" />
    <rect x="52" y="48" width="4" height="16" rx="2" fill="#E65100" opacity="0.5" />
    <rect x="30" y="20" width="20" height="20" rx="3" fill="#1E3557" opacity="0.8" />
    <rect x="34" y="24" width="12" height="12" rx="2" fill="white" />
    <rect x="37" y="27" width="6" height="6" rx="1" fill="#E65100" opacity="0.8" />
   </svg>
  ),
  tagLabel: "QR Codes",
  tagStyle: { background: "#FFF8E1", color: "#b93c00" },
  avatarBg: "#b93c00",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Jun 17, 2026",
  readTime: "5 min",
 },
 33: {
  cat: "operations",
  imgBg: "linear-gradient(135deg,#E8F4F8 0%,#C8E6C9 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="30" y="12" width="20" height="16" rx="3" fill="#3A8FA5" opacity="0.9" />
    <rect x="34" y="17" width="12" height="3" rx="1.5" fill="white" />
    <rect x="10" y="46" width="16" height="14" rx="3" fill="white" opacity="0.9" />
    <rect x="32" y="46" width="16" height="14" rx="3" fill="white" opacity="0.9" />
    <rect x="54" y="46" width="16" height="14" rx="3" fill="white" opacity="0.9" />
    <path d="M40 28v8M18 46v-6h44v6" stroke="#1E3557" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    <rect x="14" y="51" width="8" height="3" rx="1.5" fill="#3A8FA5" opacity="0.6" />
    <rect x="36" y="51" width="8" height="3" rx="1.5" fill="#3A8FA5" opacity="0.6" />
    <rect x="58" y="51" width="8" height="3" rx="1.5" fill="#3A8FA5" opacity="0.6" />
   </svg>
  ),
  tagLabel: "Operations",
  tagStyle: { background: "var(--teal-pale)", color: "var(--teal-text)" },
  avatarBg: "var(--navy)",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Jun 22, 2026",
  readTime: "6 min",
 },
 34: {
  cat: "operations",
  imgBg: "linear-gradient(135deg,#E8EAF6 0%,#E8F4F8 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="26" r="10" fill="white" opacity="0.9" />
    <path d="M36 26l3 3 5-5" stroke="#3A8FA5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="12" y="48" width="14" height="16" rx="3" fill="white" opacity="0.9" />
    <rect x="33" y="48" width="14" height="16" rx="3" fill="white" opacity="0.9" />
    <rect x="54" y="48" width="14" height="16" rx="3" fill="white" opacity="0.9" />
    <path d="M40 36v6M19 48v-4h42v4" stroke="#1E3557" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
    <rect x="16" y="53" width="6" height="3" rx="1.5" fill="#1E3557" opacity="0.5" />
    <rect x="37" y="53" width="6" height="3" rx="1.5" fill="#1E3557" opacity="0.5" />
    <rect x="58" y="53" width="6" height="3" rx="1.5" fill="#1E3557" opacity="0.5" />
   </svg>
  ),
  tagLabel: "Operations",
  tagStyle: { background: "var(--teal-pale)", color: "var(--teal-text)" },
  avatarBg: "var(--navy)",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Jun 26, 2026",
  readTime: "5 min",
 },
 35: {
  cat: "guides",
  imgBg: "linear-gradient(135deg,#FFF8E1 0%,#FFECB3 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="18" y="14" width="44" height="52" rx="5" fill="white" opacity="0.9" />
    <rect x="26" y="24" width="28" height="3" rx="1.5" fill="#E65100" opacity="0.6" />
    <circle cx="29" cy="36" r="3" fill="#F57F17" opacity="0.5" />
    <rect x="36" y="34" width="18" height="3" rx="1.5" fill="#7A94AD" />
    <circle cx="29" cy="46" r="3" fill="#F57F17" opacity="0.5" />
    <rect x="36" y="44" width="14" height="3" rx="1.5" fill="#7A94AD" />
    <circle cx="29" cy="56" r="3" fill="#F57F17" opacity="0.5" />
    <rect x="36" y="54" width="16" height="3" rx="1.5" fill="#7A94AD" />
   </svg>
  ),
  tagLabel: "Guides",
  tagStyle: { background: "#FFF8E1", color: "#b93c00" },
  avatarBg: "#b93c00",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Jul 1, 2026",
  readTime: "6 min",
 },
 36: {
  cat: "guides",
  imgBg: "linear-gradient(135deg,#E8F4F8 0%,#E0F7FA 100%)",
  img: (
   <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="14" y="22" width="30" height="40" rx="4" fill="white" opacity="0.9" />
    <rect x="19" y="28" width="20" height="3" rx="1.5" fill="#7A94AD" />
    <rect x="19" y="35" width="14" height="3" rx="1.5" fill="#7A94AD" />
    <path d="M22 48l14 8M22 56l14-8" stroke="#FF6B6B" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    <rect x="46" y="26" width="22" height="22" rx="3" fill="#1E3557" opacity="0.8" />
    <rect x="50" y="30" width="14" height="14" rx="2" fill="white" />
    <rect x="53" y="33" width="8" height="8" rx="1" fill="#3A8FA5" />
    <circle cx="57" cy="58" r="7" fill="#3A8FA5" opacity="0.85" />
    <path d="M54 58l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
   </svg>
  ),
  tagLabel: "Guides",
  tagStyle: { background: "var(--teal-pale)", color: "var(--teal-text)" },
  avatarBg: "var(--navy)",
  avatarInitials: "M",
  author: "Maduranga, founder of FeedSolve",
  date: "Jul 6, 2026",
  readTime: "5 min",
 },
};

const defaultVisual = {
 cat: "guides",
 imgBg: "linear-gradient(135deg,#E8F4F8 0%,#E0F7FA 100%)",
 img: (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
   <rect x="20" y="20" width="40" height="40" rx="8" fill="white" opacity="0.9" />
   <rect x="30" y="35" width="20" height="3" rx="1.5" fill="#3A8FA5" />
   <rect x="30" y="42" width="14" height="3" rx="1.5" fill="#7A94AD" />
  </svg>
 ),
 tagLabel: "Article",
 tagStyle: { background: "var(--teal-pale)", color: "var(--teal-text)" },
 avatarBg: "var(--navy)",
 avatarInitials: "M",
 author: "Maduranga, founder of FeedSolve",
 date: "Mar 2026",
 readTime: "4 min",
};

const formatDate = (iso: string) =>
 new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

function buildPosts(blogs: HubPost[]) {
 return blogs.map((blog) => {
  const v = postVisuals[blog.id] ?? defaultVisual;
  const author = blog.author ?? v.author;
  return {
   cat: blog.cat ?? v.cat,
   imgBg: v.imgBg,
   img: v.img,
   tagLabel: blog.tagLabel ?? v.tagLabel,
   tagStyle: v.tagStyle,
   avatarBg: v.avatarBg,
   avatarInitials: author.charAt(0).toUpperCase() || v.avatarInitials,
   title: blog.title,
   excerpt: excerpts[blog.id] ?? blog.description,
   author,
   date: formatDate(blog.datePublished),
   readTime: blog.readTime ?? v.readTime,
   href: `${blog.slug}/`,
  };
 });
}

export default function BlogHubClient({
 blogs,
 cmsPosts = [],
 initialPage = 1,
}: {
 blogs: HubPost[];
 /** Newest-first posts from the Bunzy CMS; shown ahead of the local posts. */
 cmsPosts?: HubPost[];
 initialPage?: number;
}) {
 const posts = useMemo(() => buildPosts([...cmsPosts, ...blogs]), [cmsPosts, blogs]);
 const [activeCat, setActiveCat] = useState("all");
 const [searchQuery, setSearchQuery] = useState("");
 const [currentPage, setCurrentPage] = useState(initialPage);

 const filteredPosts = posts.filter((p) => {
  const matchesCat = activeCat === "all" || p.cat === activeCat;
  if (!searchQuery.trim()) return matchesCat;
  const q = searchQuery.toLowerCase();
  const matchesSearch = p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
  return matchesCat && matchesSearch;
 });

 const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
 const start = (currentPage - 1) * POSTS_PER_PAGE;
 const visiblePosts = filteredPosts.slice(start, start + POSTS_PER_PAGE);

 const handleCategoryChange = (cat: string) => {
  setActiveCat(cat);
  setCurrentPage(1);
 };

 const handleSearchChange = (value: string) => {
  setSearchQuery(value);
  setCurrentPage(1);
 };

 // Only the unfiltered "All Posts" listing has a real static route per page
 // (see src/app/blog/page/[page]/page.tsx); a filtered or searched view has
 // no route of its own, so its pagination stays client-side only.
 const isDefaultView = activeCat === "all" && !searchQuery.trim();
 const pageHref = (page: number) => (page <= 1 ? "/blog/" : `/blog/page/${page}/`);

 return (
  <>
   <Navbar variant="blog" />
   <main id="main-content">

   {/* HERO */}
   <div className="blog-page-hero">
    <div className="blog-page-hero-glow" />
    <div
     className="section-label"
     style={{
      background: "rgba(255,255,255,0.1)",
      color: "rgba(255,255,255,0.75)",
      marginBottom: 20,
      display: "inline-flex",
     }}
    >
     <BookOpen size={12} /> The FeedSolve Blog
    </div>
    <h1>
     Insights on feedback,<br />operations, and growth
    </h1>
    <p>Practical guides, case studies, and ideas for teams who take customer feedback seriously.</p>
    <div className="blog-hero-search">
     <Search size={16} />
     <label htmlFor="blog-search" className="sr-only">Search articles</label>
     <input
      id="blog-search"
      type="search"
      placeholder="Search articles..."
      value={searchQuery}
      onChange={(e) => handleSearchChange(e.target.value)}
      autoComplete="off"
      aria-label="Search articles"
     />
    </div>
   </div>

   {/* CATEGORY BAR */}
   <div className="cat-bar">
    <div className="cat-inner">
     {categories.map((cat) => (
      <button
       key={cat.id}
       className={`cat-btn${activeCat === cat.id ? " active" : ""}`}
       onClick={() => handleCategoryChange(cat.id)}
      >
       {cat.label}
      </button>
     ))}
    </div>
   </div>

   {/* MAIN */}
   <div className="blog-main">

    {/* FEATURED POST - only when showing all */}
    {activeCat === "all" && !searchQuery.trim() && (
     <div className="listing-featured">
      <div>
       <div className="listing-fp-tag">
        <Star size={11} /> Featured
       </div>
       <h2>{blogs[0].title}</h2>
       <p className="listing-featured-desc">
        Feedback resolution rate measures how many complaints your team actually resolves. Learn why it matters more than NPS for SMBs - and how to improve it fast.
       </p>
       <div className="listing-post-meta">
        <div className="listing-author-avatar" style={{ background: "var(--teal-btn)" }}>M</div>
        <div className="listing-post-meta-text">
         <div className="meta-name">Maduranga, founder of FeedSolve</div>
         <div className="meta-date">{formatDate(blogs[0].datePublished)} · 5 min read</div>
        </div>
       </div>
       <Link href={`${blogs[0].slug}/`} className="btn-primary teal">
        Read full post <ArrowRight size={15} />
       </Link>
      </div>
      <div className="listing-fp-visual">
       <div className="listing-fp-stat-row">
        <div className="listing-fp-stat">
         <div className="listing-fp-stat-n">80%</div>
         <div className="listing-fp-stat-l">Healthy resolution rate</div>
        </div>
        <div className="listing-fp-stat">
         <div className="listing-fp-stat-n">95%</div>
         <div className="listing-fp-stat-l">Companies collect feedback</div>
        </div>
        <div className="listing-fp-stat">
         <div className="listing-fp-stat-n">5%</div>
         <div className="listing-fp-stat-l">Track resolution</div>
        </div>
       </div>
       <div
        style={{
         background: "rgba(255,255,255,0.05)",
         borderRadius: 10,
         padding: 16,
         border: "1px solid rgba(255,255,255,0.08)",
        }}
       >
        <div
         style={{
          fontSize: 11,
          fontWeight: 700,
          color: "var(--muted-on-navy)",
          textTransform: "uppercase",
          letterSpacing: "0.07em",
          marginBottom: 10,
         }}
        >
         The resolution gap
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
         <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--muted-on-navy)" }}>
          <MessageCircle size={12} style={{ color: "#3A8FA5" }} /> Feedback submitted
         </div>
         <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--muted-on-navy)" }}>
          <ArrowDown size={12} style={{ color: "var(--muted-on-navy)" }} /> No tracking or ownership
         </div>
         <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--muted-on-navy)" }}>
          <XCircle size={12} style={{ color: "#FF6B6B" }} /> Issue never resolved
         </div>
        </div>
       </div>
      </div>
     </div>
    )}

    {/* POSTS GRID */}
    <div className="posts-grid">
     {visiblePosts.map((post, i) => (
      <Link key={i} href={post.href} className="post-card">
       <div className="post-card-img" style={{ background: post.imgBg }} role="img" aria-label={`${post.tagLabel} article illustration`}>
        {post.img}
       </div>
       <div className="post-card-body">
        <div className="post-tag" style={post.tagStyle}>{post.tagLabel}</div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className="post-card-footer">
         <div className="pc-avatar" style={{ background: post.avatarBg }}>{post.avatarInitials}</div>
         <div className="post-card-meta">{post.author} · {post.date} · {post.readTime}</div>
         <span className="post-card-read">Read <ArrowRight size={13} /></span>
        </div>
       </div>
      </Link>
     ))}
    </div>

    {visiblePosts.length === 0 && (
     <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-mid)" }}>
      <p style={{ fontSize: 16 }}>No posts found.</p>
     </div>
    )}

    {/* PAGINATION
        In the default view (All Posts, no search) each page of the grid is
        also a real static route (/blog/, /blog/page/2/, ...), so every post
        gets a crawlable link from somewhere in the static HTML without a
        separate archive list. A real <Link href> is used instead of a plain
        button whenever that route exists; filtered/search views still page
        client-side only, since those subsets have no route of their own. */}
    {totalPages > 1 && (
     <div className="pagination">
      {isDefaultView ? (
       <Link
        href={pageHref(Math.max(1, currentPage - 1))}
        className="page-btn"
        aria-disabled={currentPage === 1}
        style={{ opacity: currentPage === 1 ? 0.4 : 1, pointerEvents: currentPage === 1 ? "none" : "auto" }}
       >
        <ChevronLeft size={14} />
       </Link>
      ) : (
       <button
        className="page-btn"
        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
        disabled={currentPage === 1}
        style={{ opacity: currentPage === 1 ? 0.4 : 1 }}
       >
        <ChevronLeft size={14} />
       </button>
      )}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) =>
       isDefaultView ? (
        <Link
         key={page}
         href={pageHref(page)}
         className={`page-btn${currentPage === page ? " active" : ""}`}
        >
         {page}
        </Link>
       ) : (
        <button
         key={page}
         className={`page-btn${currentPage === page ? " active" : ""}`}
         onClick={() => setCurrentPage(page)}
        >
         {page}
        </button>
       )
      )}
      {isDefaultView ? (
       <Link
        href={pageHref(Math.min(totalPages, currentPage + 1))}
        className="page-btn"
        aria-disabled={currentPage === totalPages}
        style={{ opacity: currentPage === totalPages ? 0.4 : 1, pointerEvents: currentPage === totalPages ? "none" : "auto" }}
       >
        <ChevronRight size={14} />
       </Link>
      ) : (
       <button
        className="page-btn"
        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
        disabled={currentPage === totalPages}
        style={{ opacity: currentPage === totalPages ? 0.4 : 1 }}
       >
        <ChevronRight size={14} />
       </button>
      )}
     </div>
    )}

    {/* NEWSLETTER */}
    <div className="newsletter-bar">
     <div>
      <h3>Get new posts in your inbox</h3>
      <p className="newsletter-bar-desc">
       No spam, no noise. Just one useful article every week on feedback, operations, and product updates.
      </p>
     </div>
     <div>
      <NewsletterForm />
     </div>
    </div>
   </div>

   </main>

   <Footer variant="blog" />
  </>
 );
}
