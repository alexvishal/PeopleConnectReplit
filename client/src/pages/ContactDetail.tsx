import { useQuery, useMutation } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { Contact, Activity, InsertActivity } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Mail, Phone, Building2, Plus, Calendar, MessageCircle, PhoneCall, Users } from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useState } from "react";
import { AddActivityDialog } from "@/components/AddActivityDialog";
import { format } from "date-fns";

const activityIcons = {
  call: PhoneCall,
  email: Mail,
  meeting: Users,
  note: MessageCircle,
};

export default function ContactDetail() {
  const params = useParams();
  const [, navigate] = useLocation();
  const contactId = parseInt(params.id || "");
  const [activityDialogOpen, setActivityDialogOpen] = useState(false);

  const { data: contact, isLoading: contactLoading } = useQuery<Contact>({
    queryKey: ["/api/contacts", contactId],
    queryFn: async () => {
      const response = await fetch(`/api/contacts/${contactId}`);
      if (!response.ok) throw new Error("Failed to fetch contact");
      return response.json();
    },
  });

  const { data: activities = [], isLoading: activitiesLoading } = useQuery<Activity[]>({
    queryKey: ["/api/contacts", contactId, "activities"],
    queryFn: async () => {
      const response = await fetch(`/api/contacts/${contactId}/activities`);
      if (!response.ok) throw new Error("Failed to fetch activities");
      return response.json();
    },
  });

  const createActivityMutation = useMutation({
    mutationFn: async (data: Omit<InsertActivity, "contactId">) => {
      return await apiRequest("POST", `/api/contacts/${contactId}/activities`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contacts", contactId, "activities"] });
      setActivityDialogOpen(false);
    },
  });

  if (contactLoading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="container max-w-5xl mx-auto space-y-6">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!contact) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="container max-w-5xl mx-auto">
          <p className="text-muted-foreground">Contact not found</p>
        </div>
      </div>
    );
  }

  const initials = contact.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              data-testid="button-back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              Contact Details
            </h1>
          </div>
        </div>
      </header>

      <main className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <Card className="p-6">
          <div className="flex items-start gap-4 flex-wrap">
            <Avatar className="h-20 w-20">
              {contact.photoUrl && <AvatarImage src={contact.photoUrl} alt={contact.name} />}
              <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="text-contact-name">
                {contact.name}
              </h2>

              <div className="space-y-2">
                {contact.email && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span data-testid="text-contact-email">{contact.email}</span>
                  </div>
                )}
                {contact.phone && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span data-testid="text-contact-phone">{contact.phone}</span>
                  </div>
                )}
                {contact.company && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Building2 className="h-4 w-4" />
                    <span data-testid="text-contact-company">{contact.company}</span>
                  </div>
                )}
              </div>

              {contact.tags && contact.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {contact.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              {contact.notes && (
                <p className="mt-4 text-sm text-muted-foreground" data-testid="text-contact-notes">
                  {contact.notes}
                </p>
              )}
            </div>
          </div>
        </Card>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Activity Timeline</h3>
            <Button
              onClick={() => setActivityDialogOpen(true)}
              className="gap-2"
              size="sm"
              data-testid="button-add-activity"
            >
              <Plus className="h-4 w-4" />
              Add Activity
            </Button>
          </div>

          {activitiesLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-24 w-full" />
              ))}
            </div>
          ) : activities.length === 0 ? (
            <Card className="p-8 text-center">
              <Calendar className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
              <p className="text-muted-foreground">No activities yet</p>
              <p className="text-sm text-muted-foreground/80 mt-1">
                Add an activity to track interactions with this contact
              </p>
            </Card>
          ) : (
            <div className="space-y-3">
              {activities.map((activity) => {
                const Icon = activityIcons[activity.type as keyof typeof activityIcons];
                return (
                  <Card key={activity.id} className="p-4" data-testid={`activity-${activity.id}`}>
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="secondary" className="text-xs capitalize">
                            {activity.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {format(new Date(activity.createdAt), "MMM d, yyyy 'at' h:mm a")}
                          </span>
                        </div>
                        <p className="text-sm text-foreground" data-testid={`activity-description-${activity.id}`}>
                          {activity.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <AddActivityDialog
        open={activityDialogOpen}
        onOpenChange={setActivityDialogOpen}
        onSubmit={(data: Omit<InsertActivity, "contactId">) => createActivityMutation.mutate(data)}
        isLoading={createActivityMutation.isPending}
      />
    </div>
  );
}
