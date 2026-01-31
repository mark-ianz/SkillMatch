import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimatedTabsRoot, AnimatedTabsContent, AnimatedTabsList, AnimatedTabsTrigger } from "@/components/ui/animated-tabs";
import { FileText } from "lucide-react";
import { ApplicationCard } from "./ApplicationCard";
import { ApplicationWithJobDetails } from "@/types/application.types";

interface StatusConfig {
  label: string;
  icon: React.ElementType;
  color: string;
  dotColor: string;
}

interface ApplicationTabsProps {
  applications: ApplicationWithJobDetails[];
  statusConfig: Record<string, StatusConfig>;
  activeTab: string;
  onTabChange: (value: string) => void;
}

export function ApplicationTabs({
  applications,
  statusConfig,
  activeTab,
  onTabChange,
}: ApplicationTabsProps) {
  const filteredApplications =
    activeTab === "ALL"
      ? applications
      : applications.filter((app) => app.application_status_id.toString() === activeTab);

  return (
    <AnimatedTabsRoot value={activeTab} onValueChange={onTabChange} className="w-full">
      <div className="overflow-x-auto scrollbar-hide pb-2 -mx-1 px-1">
        <AnimatedTabsList className="flex w-max gap-1 lg:grid lg:w-full lg:grid-cols-6 mb-6">
          <AnimatedTabsTrigger value="ALL" className="text-xs sm:text-sm px-2 sm:px-3 min-w-fit">
            All
            <Badge variant="secondary" className="ml-1 sm:ml-2 text-xs scale-90 sm:scale-100">
              {applications.length}
            </Badge>
          </AnimatedTabsTrigger>
          <AnimatedTabsTrigger value="8" className="text-xs sm:text-sm px-2 sm:px-3 min-w-fit">
            Applied
            <Badge variant="secondary" className="ml-1 sm:ml-2 text-xs scale-90 sm:scale-100">
              {applications.filter((a) => a.application_status_id === 8).length}
            </Badge>
          </AnimatedTabsTrigger>
          <AnimatedTabsTrigger value="9" className="text-xs sm:text-sm px-2 sm:px-3 min-w-fit">
            Interview
            <Badge variant="secondary" className="ml-1 sm:ml-2 text-xs scale-90 sm:scale-100">
              {
                applications.filter((a) => a.application_status_id === 9)
                  .length
              }
            </Badge>
          </AnimatedTabsTrigger>
          <AnimatedTabsTrigger value="10" className="text-xs sm:text-sm px-2 sm:px-3 min-w-fit">
            Selected
            <Badge variant="secondary" className="ml-1 sm:ml-2 text-xs scale-90 sm:scale-100">
              {applications.filter((a) => a.application_status_id === 10).length}
            </Badge>
          </AnimatedTabsTrigger>
          <AnimatedTabsTrigger value="11" className="text-xs sm:text-sm px-2 sm:px-3 min-w-fit">
            Accepted
            <Badge variant="secondary" className="ml-1 sm:ml-2 text-xs scale-90 sm:scale-100">
              {applications.filter((a) => a.application_status_id === 11).length}
            </Badge>
          </AnimatedTabsTrigger>
          <AnimatedTabsTrigger value="3" className="text-xs sm:text-sm px-2 sm:px-3 min-w-fit">
            Rejected
            <Badge variant="secondary" className="ml-1 sm:ml-2 text-xs scale-90 sm:scale-100">
              {applications.filter((a) => a.application_status_id === 3).length}
            </Badge>
          </AnimatedTabsTrigger>
        </AnimatedTabsList>
      </div>

      <AnimatedTabsContent value={activeTab} className="mt-0">
        {filteredApplications.length === 0 ? (
          <Card className="p-12">
            <div className="text-center">
              <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                No applications found
              </h3>
              <p className="text-sm text-muted-foreground">
                {activeTab === "ALL"
                  ? "You haven't applied to any jobs yet."
                  : `You don't have any applications in "${
                      statusConfig[activeTab as keyof typeof statusConfig]
                        ?.label
                    }" status.`}
              </p>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredApplications.map((application) => {
              const config =
                statusConfig[application.application_status_id.toString() as keyof typeof statusConfig];

              return (
                <ApplicationCard
                  key={application.application_id}
                  application={application}
                  statusConfig={config}
                />
              );
            })}
          </div>
        )}
      </AnimatedTabsContent>
    </AnimatedTabsRoot>
  );
}
