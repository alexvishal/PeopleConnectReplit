import { Contact } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mail, Phone, Building2, Pencil, Trash2, Eye } from "lucide-react";
import { useLocation } from "wouter";

interface ContactCardProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
}

export function ContactCard({ contact, onEdit, onDelete }: ContactCardProps) {
  const [, navigate] = useLocation();
  
  const initials = contact.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const handleCardClick = () => {
    navigate(`/contacts/${contact.id}`);
  };

  const handleButtonClick = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation();
    action();
  };

  return (
    <Card 
      className="p-4 hover-elevate cursor-pointer" 
      data-testid={`card-contact-${contact.id}`}
      onClick={handleCardClick}
    >
      <div className="flex items-start gap-4">
        <Avatar className="h-12 w-12">
          {contact.photoUrl && <AvatarImage src={contact.photoUrl} alt={contact.name} />}
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-base text-foreground truncate" data-testid={`text-contact-name-${contact.id}`}>
                {contact.name}
              </h3>
              {contact.company && (
                <p className="text-sm text-muted-foreground truncate flex items-center gap-1.5 mt-0.5">
                  <Building2 className="h-3.5 w-3.5 shrink-0" />
                  <span data-testid={`text-company-${contact.id}`}>{contact.company}</span>
                </p>
              )}
            </div>
            
            <div className="flex items-center gap-1 shrink-0">
              <Button
                size="icon"
                variant="ghost"
                onClick={(e) => handleButtonClick(e, () => onEdit(contact))}
                data-testid={`button-edit-${contact.id}`}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={(e) => handleButtonClick(e, () => onDelete(contact))}
                data-testid={`button-delete-${contact.id}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="space-y-1">
            {contact.email && (
              <p className="text-sm text-foreground/80 truncate flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span data-testid={`text-email-${contact.id}`}>{contact.email}</span>
              </p>
            )}
            {contact.phone && (
              <p className="text-sm text-foreground/80 truncate flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span data-testid={`text-phone-${contact.id}`}>{contact.phone}</span>
              </p>
            )}
          </div>
          
          {contact.notes && (
            <p className="text-sm text-muted-foreground mt-2 line-clamp-2" data-testid={`text-notes-${contact.id}`}>
              {contact.notes}
            </p>
          )}
          
          {contact.tags && contact.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3" data-testid={`tags-${contact.id}`}>
              {contact.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
