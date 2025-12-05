import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileSpreadsheet, Plus, Trash2, Save, Download, RefreshCw } from "lucide-react";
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
  const [data, setData] = useState<DataRow[]>(() => generateMockData());
  const [isExporting, setIsExporting] = useState(false);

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

  const handleAddRow = () => {
    const date = new Date();
    const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');
    const randomSuffix = Math.floor(Math.random() * 10);
    const newRef = `Ref-${dateStr}-${randomSuffix}`;
    
    const newRow = {
      id: newRef,
      ref: newRef,
      matricule: 0,
      processus: "Nouveau",
      detailsReclamation: "-",
      dateReclamation: new Date().toLocaleDateString()
    };
    setData([newRow, ...data]);
    toast({ description: "New reclamation added." });
  };

  const handleClear = () => {
    if (confirm("Are you sure you want to clear all data?")) {
      setData([]);
      toast({ description: "Data cleared." });
    }
  };

  const handleRegenerate = () => {
    setData(generateMockData());
    toast({ description: "Data reset to original source." });
  };

  const handleCellEdit = (id: string, field: string, value: string) => {
    setData(prev => prev.map(row => 
      row.id === id ? { ...row, [field]: value } : row
    ));
  };

  const handleDeleteRow = (id: string) => {
    setData(prev => prev.filter(row => row.id !== id));
  };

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
                {data.length} enregistrements
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleRegenerate} className="h-9">
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset
            </Button>
            <Button variant="outline" size="sm" onClick={handleClear} className="h-9 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30">
              <Trash2 className="w-4 h-4 mr-2" />
              Clear
            </Button>
            <Button variant="secondary" size="sm" onClick={handleAddRow} className="h-9">
              <Plus className="w-4 h-4 mr-2" />
              Nouveau
            </Button>
            <Button 
              onClick={handleExport} 
              disabled={isExporting || data.length === 0}
              className="h-9 bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg transition-all"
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
          {data.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
              <FileSpreadsheet className="w-12 h-12 mb-4 opacity-20" />
              <p>Aucune donnée disponible.</p>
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
                  <th className="px-6 py-3 text-right border-b border-border/50 w-16">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                <AnimatePresence mode="popLayout">
                  {data.map((row) => (
                    <motion.tr 
                      key={row.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, backgroundColor: "rgba(239, 68, 68, 0.1)" }}
                      className="group bg-card hover:bg-muted/30 transition-colors"
                    >
                      {columns.map(col => (
                        <td key={`${row.id}-${col.key}`} className="px-6 py-3 align-top">
                          {col.key === 'detailsReclamation' ? (
                            <textarea
                              value={row[col.key]}
                              onChange={(e) => handleCellEdit(row.id, col.key, e.target.value)}
                              className="bg-transparent w-full border-none p-0 focus:ring-0 focus:outline-none text-foreground/90 placeholder:text-muted-foreground/50 resize-none min-h-[2.5rem] overflow-hidden"
                              style={{ height: 'auto', minHeight: '40px' }}
                              rows={Math.max(2, (row[col.key] || '').split('\n').length)}
                            />
                          ) : (
                            <input
                              value={row[col.key]}
                              onChange={(e) => handleCellEdit(row.id, col.key, e.target.value)}
                              className={`bg-transparent w-full border-none p-0 focus:ring-0 focus:outline-none text-foreground/90 placeholder:text-muted-foreground/50 ${
                                col.key === 'matricule' ? 'font-mono text-primary font-medium' : ''
                              }`}
                            />
                          )}
                        </td>
                      ))}
                      <td className="px-6 py-3 text-right align-top">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => handleDeleteRow(row.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </td>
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
