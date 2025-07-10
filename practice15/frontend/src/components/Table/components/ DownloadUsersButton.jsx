import React from 'react';
import { Button } from '@mui/material';

const DownloadUsersButton = ({ users }) => {
  const handleDownload = () => {
    if (!users || users.length === 0) {
      alert("No users to download!");
      return;
    }

    const headers = ['Username', 'Email', 'Phone'];
    const rows = users.map(user => [
      user.username,
      user.email,
      user.phone
    ]);

    const csvContent =
      [headers, ...rows]
        .map(e => e.join(","))
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "users.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Button
      variant="contained"
      color="primary"
      onClick={handleDownload}
    >
      Download Users 
    </Button>
  );
};

export default DownloadUsersButton;
