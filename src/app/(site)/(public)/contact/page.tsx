import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  HelpCircle,
  Building2,
} from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/page_specific/contact/ContactForm";

// SEO Metadata
export const metadata: Metadata = {
  title: "Contact Us | SkillMatch - QCU OJT Placement Platform",
  description:
    "Get in touch with the SkillMatch team. We're here to help QCU students and partner companies with OJT placement questions, support, and partnership inquiries.",
  keywords: [
    "SkillMatch contact",
    "QCU support",
    "OJT help",
    "internship assistance",
    "contact SkillMatch",
    "customer support",
    "partnership inquiry",
  ],
  authors: [{ name: "SkillMatch Team" }],
  creator: "SkillMatch",
  publisher: "SkillMatch",
  openGraph: {
    title: "Contact Us - SkillMatch Support",
    description:
      "Have questions about SkillMatch? Contact our support team for assistance with OJT placements, partnerships, and more.",
    type: "website",
    locale: "en_PH",
    url: "https://skillmatch.com/contact",
    siteName: "SkillMatch",
    images: [
      {
        url: "/og-contact.jpg",
        width: 1200,
        height: 630,
        alt: "Contact SkillMatch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | SkillMatch",
    description:
      "Get in touch with the SkillMatch team for OJT placement support and inquiries.",
    images: ["/og-contact.jpg"],
  },
  alternates: {
    canonical: "https://skillmatch.com/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "skillmatch.qcu@gmail.com",
    href: "mailto:skillmatch.qcu@gmail.com",
    description: "For general inquiries",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(02) 8806-3049",
    href: "tel:+6288063049",
    description: "Monday - Friday",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Quezon City University",
    href: "https://maps.google.com/?q=Quezon+City+University",
    description: "San Bartolome, Novaliches, QC",
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "8:00 AM - 5:00 PM",
    href: null,
    description: "Philippine Standard Time",
  },
];

const quickLinks = [
  {
    icon: HelpCircle,
    title: "FAQs",
    description: "Find answers to commonly asked questions",
    href: "/faqs",
  },
  {
    icon: Building2,
    title: "Partner With Us",
    description: "Learn about company partnership opportunities",
    href: "/about#partner",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-primary/10 to-transparent px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="absolute inset-0 bg-[url('/images/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

        <div className="relative mx-auto max-w-4xl text-center">
          <Badge
            variant="secondary"
            className="mb-4 inline-flex items-center gap-1 px-3 py-1"
          >
            <MessageCircle className="h-3 w-3" />
            Get in Touch
          </Badge>

          <h1 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Contact <span className="text-primary">SkillMatch</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base text-gray-600 sm:text-lg lg:text-xl">
            Have questions, feedback, or need assistance? We&apos;re here to help
            QCU students and partner companies succeed.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
            {/* Contact Form - Takes 2 columns on large screens */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
                  Send us a Message
                </h2>
                <p className="mt-2 text-sm text-gray-600 sm:text-base">
                  Fill out the form below and we&apos;ll get back to you as soon
                  as possible.
                </p>
              </div>

              <ContactForm />
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              {/* Contact Information */}
              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sm font-medium text-gray-900 hover:text-primary"
                            target={
                              item.href.startsWith("http") ? "_blank" : undefined
                            }
                            rel={
                              item.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-gray-900">
                            {item.value}
                          </p>
                        )}
                        <p className="text-xs text-gray-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Quick Links */}
              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  Quick Links
                </h3>
                <div className="space-y-3">
                  {quickLinks.map((link) => (
                    <div key={link.title}>
                      {link.href ? (
                        <Link
                          href={link.href}
                          className="group flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-gray-50"
                        >
                          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-gray-100 group-hover:bg-primary/10">
                            <link.icon className="h-4 w-4 text-gray-600 group-hover:text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 group-hover:text-primary">
                              {link.title}
                            </p>
                            <p className="text-xs text-gray-500">
                              {link.description}
                            </p>
                          </div>
                        </Link>
                      ) : (
                        <div className="flex items-start gap-3 rounded-lg p-2 opacity-60">
                          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-gray-100">
                            <link.icon className="h-4 w-4 text-gray-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {link.title}
                            </p>
                            <p className="text-xs text-gray-500">
                              {link.description}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Card>

              {/* Response Time */}
              <Card className="bg-primary/5 p-6">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 flex-shrink-0 text-primary" />
                  <div>
                    <h4 className="font-medium text-gray-900">Response Time</h4>
                    <p className="mt-1 text-sm text-gray-600">
                      We typically respond within 24-48 hours during business
                      days. For urgent matters, please call our office directly.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
