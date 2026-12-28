"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Globe,
  Mail,
  Facebook,
  Calendar,
  Instagram,
  Twitter,
  MapPin,
  Phone,
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CompanyProfile as CompanyProfileType } from "@/types/company.types";
import CompanyEmptyImage from "./CompanyEmptyImage";
import { CopyLinkButton } from "@/components/common/button/CopyLinkButton";
import LinkWithIcon from "@/components/global/LinkWithIcon";
import { SaveCompanyButton } from "./SaveCompanyButton";
import { useEffect, useState } from "react";

export function CompanyProfile({
  className,
  company,
  isFullView = false,
}: {
  className?: string;
  company: CompanyProfileType;
  isFullView?: boolean;
}) {
  const [baseUrl, setBaseUrl] = useState(
    process.env.NEXT_PUBLIC_FRONTEND_BASE_URL || ""
  );
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_FRONTEND_BASE_URL) {
      setBaseUrl(window.location.origin);
    }
  }, []);
  const companyUrl = `${baseUrl}/view/company/${company.company_id}`;
  const foundedDate = company.date_founded
    ? new Intl.DateTimeFormat("en-US", {
        timeZone: "UTC",
        month: "long",
        day: "2-digit",
        year: "numeric",
      }).format(new Date(company.date_founded))
    : "Not provided";

  return (
    <Card className={cn("p-4 sm:p-6 shadow-sm", className)}>
      <div className="space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
          {/* Square Company Logo */}
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden flex-shrink-0 bg-muted border border-border">
            {company?.company_image ? (
              <Image
                src={company?.company_image}
                alt={`${company?.company_name} logo`}
                fill
                className="object-cover"
              />
            ) : (
              <CompanyEmptyImage />
            )}
          </div>

          {/* Company Name and Actions */}
          <div className="flex-1 min-w-0 w-full text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-2 sm:gap-4 mb-3 sm:mb-4">
              <div className="min-w-0 flex-1">
                {!isFullView ? (
                  <LinkWithIcon
                    path={"/view/company/" + company.company_id}
                    text={company?.company_name}
                    className="justify-center sm:justify-start"
                  />
                ) : (
                  <h1 className="text-xl sm:text-2xl font-bold truncate">
                    {company?.company_name}
                  </h1>
                )}
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <SaveCompanyButton companyId={company?.company_id} />
                <CopyLinkButton
                  url={companyUrl}
                  size="icon"
                  className="h-8 w-8 sm:h-9 sm:w-9"
                />
              </div>
            </div>

            {company?.industry && company?.industry.length > 0 && (
              <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 sm:gap-2">
                {company?.industry.map((ind, idx) => (
                  <Badge
                    key={idx}
                    variant="secondary"
                    className="text-xs sm:text-sm font-medium px-2 sm:px-3 py-0.5 sm:py-1"
                  >
                    {ind}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Separator />

      {company?.description && (
        <>
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-skillmatch-dark uppercase tracking-wider">
              About Company
            </h2>
            <p className="text-sm text-skillmatch-dark leading-relaxed whitespace-pre-wrap">
              {company?.description}
            </p>
          </div>
          <Separator />
        </>
      )}

      {/* Contact Information Grid */}
      <div className="space-y-5">
        <h2 className="text-lg font-semibold text-foreground uppercase tracking-wider">
          Contact Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email */}
          <div className="flex items-start gap-4">
            <div className="mt-0.5 p-2.5 rounded-lg bg-muted">
              <Mail className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                Email
              </p>
              <a
                href={`mailto:${company?.company_email}`}
                className="text-sm text-primary hover:underline break-all"
              >
                {company?.company_email}
              </a>
            </div>
          </div>

          {/* Phone Number */}
          <div className="flex items-start gap-4">
            <div className="mt-0.5 p-2.5 rounded-lg bg-muted">
              <Phone className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                Mobile
              </p>
              <a
                href={`tel:${company?.phone_number}`}
                className="text-sm text-primary hover:underline"
              >
                {company?.phone_number}
              </a>
            </div>
          </div>

          {/* Telephone */}
          <div className="flex items-start gap-4">
            <div className="mt-0.5 p-2.5 rounded-lg bg-muted">
              <Phone className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                Telephone
              </p>
              <a
                href={`tel:${company?.telephone_number}`}
                className="text-sm text-primary hover:underline"
              >
                {company?.telephone_number}
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-start gap-4">
            <div className="mt-0.5 p-2.5 rounded-lg bg-muted">
              <MapPin className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                Location
              </p>
              <p className="text-sm text-foreground">{`${company?.barangay}, ${company?.city_municipality}`}</p>
            </div>
          </div>

          {/* Website */}
          {company?.website && (
            <div className="flex items-start gap-4">
              <div className="mt-0.5 p-2.5 rounded-lg bg-muted">
                <Globe className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                  Website
                </p>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline break-all"
                >
                  {company.website}
                </a>
              </div>
            </div>
          )}

          {/* Date Founded */}
          <div className="flex items-start gap-4">
            <div className="mt-0.5 p-2.5 rounded-lg bg-muted">
              <Calendar className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                Founded
              </p>
              <p className="text-sm text-foreground">
                {foundedDate}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media Links */}
      {(company?.facebook_page ||
        company?.instagram_page ||
        company?.twitter_page) && (
        <>
          <Separator />
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-foreground uppercase tracking-wider">
              Connect With Us
            </h2>
            <div className="flex gap-3">
              {company?.facebook_page && (
                <Button variant="outline" size="icon" asChild>
                  <a
                    href={company?.facebook_page}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                </Button>
              )}
              {company?.instagram_page && (
                <Button variant="outline" size="icon" asChild>
                  <a
                    href={company?.instagram_page}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                </Button>
              )}
              {company?.twitter_page && (
                <Button variant="outline" size="icon" asChild>
                  <a
                    href={company?.twitter_page}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </>
      )}
    </Card>
  );
}
