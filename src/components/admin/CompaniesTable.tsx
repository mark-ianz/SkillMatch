"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COMPANY_ACCOUNT_STATUSES, COMPANY_STATUS_COLORS } from "@/types/admin.types";
import { Ellipsis } from "lucide-react";
import { useState } from "react";
import CompanyDetailsDialog from "./CompanyDetailsDialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import { Company } from "@/types/company.types";
import { Status } from "@/types/status.types";

export default function CompaniesTable() {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedCompany, setSelectedCompany] =
    useState<Company & Status | null>(null);

  const { data: companies, isLoading } = useQuery({
    queryKey: ["admin-companies", statusFilter],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (statusFilter !== "all") {
        params.append("status", statusFilter);
      }
      const response = await api.get<(Company & Status)[]>(
        `/admin/companies?${params.toString()}`
      );
      return response.data;
    },
  });

  const getStatusBadge = (statusId: number) => {
    const statusConfig = COMPANY_STATUS_COLORS[statusId] || {
      bg: "bg-gray-100",
      text: "text-gray-700",
      label: "Unknown"
    };
    return (
      <Badge
        variant="outline"
        className={`${statusConfig.bg} ${statusConfig.text} border-0`}
      >
        {statusConfig.label}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-10 w-[180px]" />
          </div>
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="border rounded-lg p-4">
          <div className="space-y-3">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full flex-col items-start gap-2 sm:w-auto sm:flex-row sm:items-center">
          <span className="text-sm font-medium">Filter by Status:</span>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {COMPANY_ACCOUNT_STATUSES.map((status) => (
                <SelectItem key={status.value} value={status.value.toString()}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="text-sm text-muted-foreground">
          {companies?.length || 0} companies found
        </div>
      </div>

      <div className="hidden border rounded-lg sm:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Industry</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date Registered</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {companies && companies.length > 0 ? (
              companies.map((company) => (
                <TableRow key={company.company_id}>
                  <TableCell className="font-medium">
                    {company.company_name}
                  </TableCell>
                  <TableCell>{company.company_email}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {Array.isArray(company.industry) ? (
                        company.industry.slice(0, 2).map((ind, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="text-xs"
                          >
                            {ind}
                          </Badge>
                        ))
                      ) : (
                        <Badge variant="outline" className="text-xs">
                          {company.industry}
                        </Badge>
                      )}
                      {Array.isArray(company.industry) &&
                        company.industry.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{company.industry.length - 2}
                          </Badge>
                        )}
                    </div>
                  </TableCell>
                  <TableCell>{company.city_municipality}</TableCell>
                  <TableCell>
                    {getStatusBadge(company.status_id)}
                  </TableCell>
                  <TableCell>
                    {format(
                      new Date(company.created_at),
                      "MMM d, yyyy"
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedCompany(company)}
                    >
                      <Ellipsis className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8">
                  No companies found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="space-y-3 sm:hidden">
        {companies && companies.length > 0 ? (
          companies.map((company) => (
            <article key={company.company_id} className="space-y-3 rounded-card border bg-card p-4 text-card-foreground">
              <div className="flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="break-words font-semibold">{company.company_name}</h2>
                  <p className="break-all text-sm text-muted-foreground">{company.company_email}</p>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={`View ${company.company_name} details`}
                  onClick={() => setSelectedCompany(company)}
                >
                  <Ellipsis className="h-4 w-4" />
                </Button>
              </div>
              <dl className="grid grid-cols-2 gap-x-3 gap-y-3 text-sm">
                <div className="min-w-0">
                  <dt className="text-xs font-medium uppercase text-muted-foreground">Industry</dt>
                  <dd className="break-words">{Array.isArray(company.industry) ? company.industry.join(", ") : company.industry || "Not provided"}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs font-medium uppercase text-muted-foreground">Location</dt>
                  <dd className="break-words">{company.city_municipality || "Not provided"}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase text-muted-foreground">Status</dt>
                  <dd className="mt-1">{getStatusBadge(company.status_id)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase text-muted-foreground">Registered</dt>
                  <dd>{format(new Date(company.created_at), "MMM d, yyyy")}</dd>
                </div>
              </dl>
            </article>
          ))
        ) : (
          <div className="rounded-card border bg-card px-4 py-10 text-center text-sm text-muted-foreground">No companies found</div>
        )}
      </div>

      {selectedCompany && (
        <CompanyDetailsDialog
          company={selectedCompany}
          open={!!selectedCompany}
          onOpenChange={(open: boolean) => !open && setSelectedCompany(null)}
        />
      )}
    </div>
  );
}
