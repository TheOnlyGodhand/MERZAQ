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
  const [data, setData] = useState<DataRow[]>(() => generateMockData(8));
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      // Simulate a small delay for effect
      await new Promise(resolve => setTimeout(resolve, 800));
      exportToExcel(data, "dataflow-export");
      toast({
        title: "Export Successful",
        description: "Your data has been downloaded as an Excel file.",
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
    const newId = `ID-${Math.floor(Math.random() * 10000)}`;
    const newRow = {
      id: newId,
      name: "New Entry",
      department: "-",
      role: "-",
      status: "Pending",
      salary: 0,
      lastActive: new Date().toISOString().split('T')[0]
    };
    setData([...data, newRow]);
    toast({ description: "New row added." });
  };

  const handleClear = () => {
    if (confirm("Are you sure you want to clear all data?")) {
      setData([]);
      toast({ description: "Data cleared." });
    }
  };

  const handleRegenerate = () => {
    setData(generateMockData(8));
    toast({ description: "Data regenerated." });
  };

  const handleCellEdit = (id: string, field: string, value: string) => {
    setData(prev => prev.map(row => 
      row.id === id ? { ...row, [field]: value } : row
    ));
  };

  const handleDeleteRow = (id: string) => {
    setData(prev => prev.filter(row => row.id !== id));
  };

  // Dynamic columns based on first row keys (excluding id if desired, but keeping it for now)
  const columns = data.length > 0 ? Object.keys(data[0]).filter(k => k !== 'id') : ['name', 'department', 'role', 'status', 'salary', 'lastActive'];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 -mt-12 relative z-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card rounded-xl shadow-xl border border-border/50 overflow-hidden"
      >
        {/* Toolbar */}
        <div className="p-4 border-b border-border/50 bg-muted/30 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h2 className="font-display font-semibold text-lg">Data Workspace</h2>
            <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs font-mono">
              {data.length} rows
            </span>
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
              Add Row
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
        <div className="overflow-x-auto min-h-[400px] max-h-[600px]">
          {data.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-muted-foreground">
              <FileSpreadsheet className="w-12 h-12 mb-4 opacity-20" />
              <p>No data available. Add a row or reset to start.</p>
            </div>
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50 sticky top-0 z-10 backdrop-blur-sm">
                <tr>
                  {columns.map(col => (
                    <th key={col} className="px-6 py-3 font-semibold tracking-wider border-b border-border/50">
                      {col}
                    </th>
                  ))}
                  <th className="px-6 py-3 text-right border-b border-border/50">Actions</th>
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
                        <td key={`${row.id}-${col}`} className="px-6 py-3">
                          <input
                            value={row[col]}
                            onChange={(e) => handleCellEdit(row.id, col, e.target.value)}
                            className="bg-transparent w-full border-none p-0 focus:ring-0 focus:outline-none text-foreground/90 placeholder:text-muted-foreground/50"
                            placeholder="Empty"
                          />
                        </td>
                      ))}
                      <td className="px-6 py-3 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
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
