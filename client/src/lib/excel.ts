import * as XLSX from 'xlsx';

export const exportToExcel = (data: any[], filename: string = 'data-export') => {
  // Create a new workbook
  const wb = XLSX.utils.book_new();
  
  // Convert data to worksheet
  const ws = XLSX.utils.json_to_sheet(data);
  
  // Append worksheet to workbook
  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
  
  // Generate buffer and trigger download
  XLSX.writeFile(wb, `${filename}.xlsx`);
};

export const generateMockData = (count: number = 10) => {
  const departments = ['Sales', 'Marketing', 'Engineering', 'HR', 'Finance'];
  const statuses = ['Active', 'Pending', 'Completed', 'Archived'];
  
  return Array.from({ length: count }).map((_, i) => ({
    id: `ID-${1000 + i}`,
    name: `Employee ${i + 1}`,
    department: departments[Math.floor(Math.random() * departments.length)],
    role: ['Manager', 'Associate', 'Director', 'Intern'][Math.floor(Math.random() * 4)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    salary: Math.floor(Math.random() * 100000) + 50000,
    lastActive: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString().split('T')[0]
  }));
};
