import JobExploreFilter from "@/components/page_specific/explore/job-postings/JobExploreFilter";
import MainLayout from "@/components/layout/MainLayout";
import Explore from "@/components/page_specific/explore/shared/Explore";
import ExploreFullInfo from "@/components/page_specific/explore/shared/ExploreFullInfo";
import SidebarProfile from "@/components/page_specific/sidebar/SidebarProfile";
import { ScrollArea } from "@/components/ui/scroll-area";

export default async function ExplorePage() {
  return (
    <MainLayout className="items-center pb-20 private-app" wrapperClassName="p-2 sm:p-4 w-full">
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 mt-2 lg:mt-4 container max-w-7xl">
        {/* Left Sidebar - Hidden on mobile, shown on large screens */}
        <div className="hidden lg:block flex-2 sticky top-24 h-fit">
          <ScrollArea className="h-[calc(100vh-7rem)]">
            <div className="space-y-6 pr-3">
              <SidebarProfile />
              <JobExploreFilter />
            </div>
          </ScrollArea>
        </div>

        {/* Mobile Filter - Shown only on smaller screens */}
        <div className="lg:hidden">
          <JobExploreFilter />
        </div>

        {/* Main content area */}
        <Explore />
        
        {/* Right panel - Hidden on mobile, shown as modal/sheet */}
        <ExploreFullInfo />
      </div>
    </MainLayout>
  );
}
