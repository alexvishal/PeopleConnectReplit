import { Contact } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Pencil, Trash2 } from "lucide-react";

interface ContactTableProps {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
}

export function ContactTable({ contacts, onEdit, onDelete }: ContactTableProps) {
  return (
    <div className="border rounded-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted/30">
              <th className="text-left text-sm font-semibold text-foreground px-4 py-3">
                Contact
              </th>
              <th className="text-left text-sm font-semibold text-foreground px-4 py-3 hidden md:table-cell">
                Email
              </th>
              <th className="text-left text-sm font-semibold text-foreground px-4 py-3 hidden lg:table-cell">
                Phone
              </th>
              <th className="text-left text-sm font-semibold text-foreground px-4 py-3 hidden sm:table-cell">
                Company
              </th>
              <th className="text-left text-sm font-semibold text-foreground px-4 py-3 hidden xl:table-cell">
                Tags
              </th>
              <th className="text-right text-sm font-semibold text-foreground px-4 py-3">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => {
              const initials = contact.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2);
              
              return (
                <tr
                  key={contact.id}
                  className="border-b last:border-b-0 hover-elevate"
                  data-testid={`row-contact-${contact.id}`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 shrink-0">
                        {contact.photoUrl && <AvatarImage src={contact.photoUrl} alt={contact.name} />}
                        <AvatarFallback className="bg-primary/10 text-primary font-medium text-sm">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-sm text-foreground" data-testid={`text-name-${contact.id}`}>
                        {contact.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-sm text-foreground/80" data-testid={`text-email-${contact.id}`}>
                      {contact.email || "-"}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <span className="text-sm text-foreground/80" data-testid={`text-phone-${contact.id}`}>
                      {contact.phone || "-"}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className="text-sm text-muted-foreground" data-testid={`text-company-${contact.id}`}>
                      {contact.company || "-"}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden xl:table-cell">
                    {contact.tags && contact.tags.length > 0 ? (
                      <div className="flex flex-wrap gap-1" data-testid={`tags-${contact.id}`}>
                        {contact.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {contact.tags.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{contact.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                    ) : (
                      <span className="text-sm text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onEdit(contact)}
                        data-testid={`button-edit-${contact.id}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onDelete(contact)}
                        data-testid={`button-delete-${contact.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
