import MainLayout from "@/components/layout/MainLayout";
import SidebarProfile from "@/components/page_specific/sidebar/SidebarProfile";
import { CompanyPostsFeed } from "@/components/page_specific/feed/CompanyPostsFeed";
import { SuggestedCompanies } from "@/components/page_specific/feed/SuggestedCompanies";
import { PlusCircleIcon } from "lucide-react";
import Link from "next/link";
import { getRoleName } from "@/lib/utils";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

export default async function FeedPage() {
  const session = await getServerSession(authConfig);
  const isAuthenticated = !!session;
  const role = session?.user?.role_id;
  const role_name = session?.user ? getRoleName(role) : null;
  const status_id = session?.user?.status_id;

  return (
    <MainLayout className="items-center pb-20 private-app" wrapperClassName="p-2 sm:p-4 w-full">
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 container max-w-7xl mt-2 lg:mt-4">
        {/* Left Sidebar - Profile (hidden on mobile) */}
        <div className="hidden lg:block flex-1">
          <div className="sticky top-24 min-w-80 flex-shrink-0">
            {isAuthenticated && role_name === "Company" && status_id === 1 && (
              <div className="px-3">
                <Link
                  href="/company/create-post"
                  className="border-2 p-4 rounded-md border-dashed flex flex-col items-center justify-center mb-6 cursor-pointer hover:bg-muted/50 transition-colors border-skillmatch-primary-blue text-skillmatch-primary-blue"
                >
                  <p>Create new feed post</p>
                  <PlusCircleIcon />
                </Link>
              </div>
            )}

            <ScrollArea className="h-[calc(100vh-7rem)]">
              <div className="flex flex-col gap-10 px-3">
                <SidebarProfile />
                <Separator />
                <SuggestedCompanies />
              </div>
            </ScrollArea>
          </div>
        </div>

        {/* Mobile: Create Post Button */}
        {isAuthenticated && role_name === "Company" && status_id === 1 && (
          <div className="lg:hidden px-2">
            <Link
              href="/company/create-post"
              className="border-2 p-3 rounded-md border-dashed flex items-center justify-center gap-2 cursor-pointer hover:bg-muted/50 transition-colors border-skillmatch-primary-blue text-skillmatch-primary-blue"
            >
              <PlusCircleIcon className="h-5 w-5" />
              <p className="text-sm font-medium">Create new feed post</p>
            </Link>
          </div>
        )}

        {/* Middle Section - Company Posts Feed */}
        <div className="flex-1 lg:flex-2">
          <CompanyPostsFeed />
        </div>
      </div>
    </MainLayout>
  );
}
