export function exportToCSV(data, filename = 'users.csv') {
    if (!data || data.length === 0) {
      console.error('No data to export');
      return;
    }
  
    const headers = Object.keys(data[0]);
  
    const csvRows = [
      headers.join(','), 
      ...data.map(row =>
        headers.map(field => {
          const cell = row[field] ?? '';
          return `"${String(cell).replace(/"/g, '""')}"`;
        }).join(',')
      ),
    ];
  
    const csvContent = csvRows.join('\n');
  
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
  
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  