import { Contact } from "@shared/schema";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Download, FileJson, FileSpreadsheet } from "lucide-react";
import { exportToJSON, exportToCSV } from "@/lib/exportUtils";

interface ExportMenuProps {
  contacts: Contact[];
}

export function ExportMenu({ contacts }: ExportMenuProps) {
  const handleExportJSON = () => {
    exportToJSON(contacts);
  };

  const handleExportCSV = () => {
    exportToCSV(contacts);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2" data-testid="button-export">
          <Download className="h-4 w-4" />
          <span className="hidden sm:inline">Export</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onClick={handleExportJSON}
          className="gap-2 cursor-pointer"
          data-testid="button-export-json"
        >
          <FileJson className="h-4 w-4" />
          Export as JSON
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={handleExportCSV}
          className="gap-2 cursor-pointer"
          data-testid="button-export-csv"
        >
          <FileSpreadsheet className="h-4 w-4" />
          Export as CSV
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
