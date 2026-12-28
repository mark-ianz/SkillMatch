"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import {
  ContactMessage,
  ContactMessageStatus,
  ContactUserType,
} from "@/types/contact.types";
import {
  MoreHorizontal,
  Eye,
  Trash2,
  CheckCircle2,
  Mail,
  MessageSquare,
  Archive,
  Building2,
  User,
  HelpCircle,
  Phone,
  Calendar,
} from "lucide-react";

const STATUS_CONFIG: Record<
  ContactMessageStatus,
  { label: string; bg: string; text: string; icon: typeof Mail }
> = {
  unread: {
    label: "Unread",
    bg: "bg-blue-100",
    text: "text-blue-700",
    icon: Mail,
  },
  read: {
    label: "Read",
    bg: "bg-gray-100",
    text: "text-gray-700",
    icon: Eye,
  },
  replied: {
    label: "Replied",
    bg: "bg-green-100",
    text: "text-green-700",
    icon: MessageSquare,
  },
  resolved: {
    label: "Resolved",
    bg: "bg-emerald-100",
    text: "text-emerald-700",
    icon: CheckCircle2,
  },
  archived: {
    label: "Archived",
    bg: "bg-orange-100",
    text: "text-orange-700",
    icon: Archive,
  },
};

const USER_TYPE_CONFIG: Record<
  ContactUserType,
  { label: string; icon: typeof User }
> = {
  guest: { label: "Guest", icon: HelpCircle },
  applicant: { label: "Applicant", icon: User },
  company: { label: "Company", icon: Building2 },
};

export default function ContactMessagesTable() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [userTypeFilter, setUserTypeFilter] = useState<string>("all");
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(
    null
  );
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [adminNotes, setAdminNotes] = useState("");
  const [dialogStatus, setDialogStatus] = useState<ContactMessageStatus>("unread");

  // Fetch messages
  const { data: messages, isLoading } = useQuery({
    queryKey: ["admin-contact-messages", statusFilter, userTypeFilter],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.append("status", statusFilter);
      if (userTypeFilter !== "all") params.append("user_type", userTypeFilter);
      const response = await api.get<ContactMessage[]>(
        `/contact?${params.toString()}`
      );
      return response.data;
    },
  });

  // Update status mutation
  const updateStatusMutation = useMutation({
    mutationFn: async ({
      messageId,
      status,
      admin_notes,
    }: {
      messageId: string;
      status?: ContactMessageStatus;
      admin_notes?: string;
    }) => {
      const response = await api.patch(`/contact/${messageId}`, {
        status,
        admin_notes,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-contact-messages"] });
      queryClient.invalidateQueries({ queryKey: ["admin-contact-unread-count"] });
      toast.success("Message updated successfully");
    },
    onError: () => {
      toast.error("Failed to update message");
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (messageId: string) => {
      await api.delete(`/contact/${messageId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-contact-messages"] });
      queryClient.invalidateQueries({ queryKey: ["admin-contact-unread-count"] });
      toast.success("Message deleted successfully");
      setIsDeleteOpen(false);
      setSelectedMessage(null);
    },
    onError: () => {
      toast.error("Failed to delete message");
    },
  });

  const handleView = async (message: ContactMessage) => {
    setSelectedMessage(message);
    setAdminNotes(message.admin_notes || "");
    // Set initial dialog status - mark as "read" if currently "unread"
    setDialogStatus(message.status === "unread" ? "read" : message.status);
    setIsViewOpen(true);

    // Mark as read if unread (auto-update on view)
    if (message.status === "unread") {
      updateStatusMutation.mutate({
        messageId: message.message_id,
        status: "read",
      });
    }
  };

  const handleStatusChange = (
    messageId: string,
    status: ContactMessageStatus
  ) => {
    updateStatusMutation.mutate({ messageId, status });
  };

  const handleSaveChanges = () => {
    if (selectedMessage) {
      updateStatusMutation.mutate(
        {
          messageId: selectedMessage.message_id,
          status: dialogStatus,
          admin_notes: adminNotes,
        },
        {
          onSuccess: () => {
            // Close the dialog after saving
            setIsViewOpen(false);
          },
        }
      );
    }
  };

  const getStatusBadge = (status: ContactMessageStatus) => {
    const config = STATUS_CONFIG[status];
    return (
      <Badge
        variant="outline"
        className={`${config.bg} ${config.text} border-0 gap-1`}
      >
        <config.icon className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  const getUserTypeBadge = (userType: ContactUserType) => {
    const config = USER_TYPE_CONFIG[userType];
    return (
      <Badge variant="secondary" className="gap-1">
        <config.icon className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Skeleton className="h-10 w-[150px]" />
            <Skeleton className="h-10 w-[150px]" />
          </div>
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="rounded-lg border p-4">
          <div className="space-y-3">
            <Skeleton className="h-12 w-full" />
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="unread">Unread</SelectItem>
              <SelectItem value="read">Read</SelectItem>
              <SelectItem value="replied">Replied</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>

          <Select value={userTypeFilter} onValueChange={setUserTypeFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="guest">Guest</SelectItem>
              <SelectItem value="applicant">Applicant</SelectItem>
              <SelectItem value="company">Company</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <span className="text-sm text-muted-foreground">
          {messages?.length || 0} message(s) found
        </span>
      </div>

      {/* Table */}
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[200px]">Sender</TableHead>
              <TableHead className="hidden sm:table-cell">Subject</TableHead>
              <TableHead className="hidden md:table-cell">Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden lg:table-cell">Date</TableHead>
              <TableHead className="w-[70px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {messages && messages.length > 0 ? (
              messages.map((message) => (
                <TableRow
                  key={message.message_id}
                  className={
                    message.status === "unread" ? "bg-blue-50/50" : undefined
                  }
                >
                  <TableCell>
                    <div className="space-y-1">
                      <p
                        className={`font-medium ${message.status === "unread" ? "font-semibold" : ""}`}
                      >
                        {message.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate max-w-[180px]">
                        {message.email}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <p className="truncate max-w-[250px]">{message.subject}</p>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {getUserTypeBadge(message.user_type)}
                  </TableCell>
                  <TableCell>{getStatusBadge(message.status)}</TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <span className="text-sm text-muted-foreground">
                      {format(new Date(message.created_at), "MMM d, yyyy")}
                    </span>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleView(message)}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() =>
                            handleStatusChange(message.message_id, "replied")
                          }
                        >
                          <MessageSquare className="mr-2 h-4 w-4" />
                          Mark as Replied
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            handleStatusChange(message.message_id, "resolved")
                          }
                        >
                          <CheckCircle2 className="mr-2 h-4 w-4" />
                          Mark as Resolved
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            handleStatusChange(message.message_id, "archived")
                          }
                        >
                          <Archive className="mr-2 h-4 w-4" />
                          Archive
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => {
                            setSelectedMessage(message);
                            setIsDeleteOpen(true);
                          }}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <Mail className="h-8 w-8 text-muted-foreground" />
                    <p className="text-muted-foreground">No messages found</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* View Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Contact Message Details</DialogTitle>
            <DialogDescription>
              Review the message and update its status
            </DialogDescription>
          </DialogHeader>

          {selectedMessage && (
            <div className="space-y-6">
              {/* Sender Info */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Sender</Label>
                  <p className="font-medium">{selectedMessage.name}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Email</Label>
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="flex items-center gap-1 text-primary hover:underline"
                  >
                    <Mail className="h-4 w-4" />
                    {selectedMessage.email}
                  </a>
                </div>
                {selectedMessage.phone_number && (
                  <div className="space-y-1">
                    <Label className="text-muted-foreground">Phone</Label>
                    <a
                      href={`tel:${selectedMessage.phone_number}`}
                      className="flex items-center gap-1 text-primary hover:underline"
                    >
                      <Phone className="h-4 w-4" />
                      {selectedMessage.phone_number}
                    </a>
                  </div>
                )}
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Received</Label>
                  <p className="flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    {format(
                      new Date(selectedMessage.created_at),
                      "MMM d, yyyy 'at' h:mm a"
                    )}
                  </p>
                </div>
              </div>

              {/* Status & Type */}
              <div className="flex flex-wrap items-center gap-2">
                {getStatusBadge(dialogStatus)}
                {getUserTypeBadge(selectedMessage.user_type)}
              </div>

              {/* Subject */}
              <div className="space-y-1">
                <Label className="text-muted-foreground">Subject</Label>
                <p className="font-medium">{selectedMessage.subject}</p>
              </div>

              {/* Message */}
              <div className="space-y-1">
                <Label className="text-muted-foreground">Message</Label>
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="whitespace-pre-wrap">{selectedMessage.message}</p>
                </div>
              </div>

              {/* Admin Notes */}
              <div className="space-y-2">
                <Label htmlFor="admin_notes">Admin Notes (Internal)</Label>
                <Textarea
                  id="admin_notes"
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Add internal notes about this message..."
                  rows={3}
                />
              </div>

              {/* Status Update */}
              <div className="space-y-2">
                <Label>Update Status</Label>
                <div className="flex flex-wrap gap-2">
                  {(
                    Object.keys(STATUS_CONFIG) as ContactMessageStatus[]
                  ).map((status) => (
                    <Button
                      key={status}
                      variant={
                        dialogStatus === status ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => setDialogStatus(status)}
                    >
                      {STATUS_CONFIG[status].label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="flex-col gap-2 sm:flex-row">
            <Button variant="outline" onClick={() => setIsViewOpen(false)}>
              Close
            </Button>
            <Button onClick={handleSaveChanges} disabled={updateStatusMutation.isPending}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Message</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this message? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>

          {selectedMessage && (
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="font-medium">{selectedMessage.name}</p>
              <p className="text-sm text-muted-foreground">
                {selectedMessage.subject}
              </p>
            </div>
          )}

          <DialogFooter className="flex-col gap-2 sm:flex-row">
            <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() =>
                selectedMessage && deleteMutation.mutate(selectedMessage.message_id)
              }
              disabled={deleteMutation.isPending}
            >
              Delete Message
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
