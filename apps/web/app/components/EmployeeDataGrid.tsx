import { DataGrid, Column, RenderCellProps } from 'react-data-grid';
import 'react-data-grid/lib/styles.css';
import { useState } from 'react';

interface Row {
  id: number;
  name: string;
  email: string;
  department: string;
  salary: number;
  isActive: boolean;
}

// Sample data
const initialRows: Row[] = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', department: 'Engineering', salary: 75000, isActive: true },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', department: 'Marketing', salary: 65000, isActive: true },
  { id: 3, name: 'Bob Johnson', email: 'bob.johnson@example.com', department: 'Sales', salary: 55000, isActive: false },
  { id: 4, name: 'Alice Williams', email: 'alice.williams@example.com', department: 'HR', salary: 60000, isActive: true },
  { id: 5, name: 'Charlie Brown', email: 'charlie.brown@example.com', department: 'Engineering', salary: 80000, isActive: true },
  { id: 6, name: 'Diana Prince', email: 'diana.prince@example.com', department: 'Design', salary: 70000, isActive: true },
  { id: 7, name: 'Edward Norton', email: 'edward.norton@example.com', department: 'Finance', salary: 85000, isActive: false },
  { id: 8, name: 'Fiona Green', email: 'fiona.green@example.com', department: 'Marketing', salary: 58000, isActive: true },
];

function CheckboxRenderer({ row, onRowChange }: RenderCellProps<Row>) {
  return (
    <input
      type="checkbox"
      checked={row.isActive}
      onChange={(e) =>
        onRowChange({ ...row, isActive: e.target.checked })
      }
    />
  );
}

export function EmployeeDataGrid() {
  const [rows, setRows] = useState(initialRows);

  const columns: Column<Row>[] = [
    { key: 'id', name: 'ID', width: 60, resizable: true },
    { key: 'name', name: 'Name', width: 150, resizable: true },
    { key: 'email', name: 'Email', width: 200, resizable: true },
    { key: 'department', name: 'Department', width: 120, resizable: true },
    { 
      key: 'salary', 
      name: 'Salary', 
      width: 100, 
      resizable: true,
      renderCell: ({ row }) => `$${row.salary.toLocaleString()}`
    },
    {
      key: 'isActive',
      name: 'Active',
      width: 70,
      renderCell: CheckboxRenderer,
      renderHeaderCell: () => 'Active'
    }
  ];

  return (
    <div style={{ height: '400px', width: '100%' }}>
      <h3 style={{ marginBottom: '1rem', color: '#333' }}>Employee Data Grid</h3>
      <DataGrid
        columns={columns}
        rows={rows}
        onRowsChange={setRows}
        className="rdg-light"
        style={{ height: '100%' }}
        headerRowHeight={40}
        rowHeight={35}
      />
    </div>
  );
}
