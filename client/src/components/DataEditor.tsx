import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileSpreadsheet, Download, RefreshCw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { exportToExcel, generateMockData } from "@/lib/excel";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface DataRow {
  id: string;
  [key: string]: any;
}

export function DataEditor() {
  const [data] = useState<DataRow[]>(() => generateMockData());
  const [isExporting, setIsExporting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Remove internal ID before exporting
      const exportData = data.map(({ id, ...rest }) => rest);
      
      exportToExcel(exportData, "reclamations-export");
      toast({
        title: "Export Successful",
        description: "Reclamations data has been downloaded.",
        className: "bg-primary text-primary-foreground border-none"
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Something went wrong.",
        variant: "destructive"
      });
    } finally {
      setIsExporting(false);
    }
  };

  // Filter data based on search term
  const filteredData = data.filter(row => 
    Object.values(row).some(val => 
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Define specific column order for this dataset
  const columns = [
    { key: 'ref', label: 'Ref', width: 'w-32' },
    { key: 'matricule', label: 'Matricule', width: 'w-24' },
    { key: 'processus', label: 'Processus', width: 'w-40' },
    { key: 'detailsReclamation', label: 'Détails Réclamation', width: 'w-auto min-w-[300px]' },
    { key: 'dateReclamation', label: 'Date', width: 'w-32' }
  ];

  return (
    <div className="w-full max-w-[90rem] mx-auto p-6 -mt-12 relative z-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card rounded-xl shadow-xl border border-border/50 overflow-hidden flex flex-col h-[80vh]"
      >
        {/* Toolbar */}
        <div className="p-4 border-b border-border/50 bg-muted/30 flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-semibold text-lg leading-none">Gestion des Réclamations</h2>
              <span className="text-muted-foreground text-xs">
                {filteredData.length} enregistrements
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 flex-1 justify-end">
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 h-9 bg-background"
              />
            </div>
            <Button 
              onClick={handleExport} 
              disabled={isExporting || data.length === 0}
              className="h-9 bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg transition-all ml-2"
            >
              {isExporting ? (
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
              Export Excel
            </Button>
          </div>
        </div>

        {/* Table Area */}
        <div className="flex-1 overflow-auto relative">
          {filteredData.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
              <FileSpreadsheet className="w-12 h-12 mb-4 opacity-20" />
              <p>Aucune donnée trouvée.</p>
            </div>
          ) : (
            <table className="w-full text-sm text-left border-collapse">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50 sticky top-0 z-10 backdrop-blur-sm shadow-sm">
                <tr>
                  {columns.map(col => (
                    <th key={col.key} className={`px-6 py-3 font-semibold tracking-wider border-b border-border/50 ${col.width}`}>
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                <AnimatePresence mode="popLayout">
                  {filteredData.map((row) => (
                    <motion.tr 
                      key={row.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="group bg-card hover:bg-muted/30 transition-colors"
                    >
                      {columns.map(col => (
                        <td key={`${row.id}-${col.key}`} className="px-6 py-3 align-top">
                          <div className={`py-1 ${col.key === 'matricule' ? 'font-mono text-primary font-medium' : ''}`}>
                            {col.key === 'detailsReclamation' ? (
                              <p className="whitespace-pre-wrap leading-relaxed text-foreground/90">
                                {row[col.key]}
                              </p>
                            ) : (
                              row[col.key]
                            )}
                          </div>
                        </td>
                      ))}
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          )}
        </div>
      </motion.div>
    </div>
  );
}
