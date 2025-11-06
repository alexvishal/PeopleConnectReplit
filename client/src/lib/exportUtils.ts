import { Contact } from "@shared/schema";

export function exportToJSON(contacts: Contact[], filename = "contacts.json") {
  const dataStr = JSON.stringify(contacts, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function exportToCSV(contacts: Contact[], filename = "contacts.csv") {
  if (contacts.length === 0) {
    return;
  }

  const headers = ["Name", "Email", "Phone", "Company", "Tags", "Notes"];
  const rows = contacts.map((contact) => [
    contact.name,
    contact.email || "",
    contact.phone || "",
    contact.company || "",
    contact.tags?.join("; ") || "",
    contact.notes || "",
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) =>
      row.map((field) => `"${field.replace(/"/g, '""')}"`).join(",")
    ),
  ].join("\n");

  const dataBlob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
