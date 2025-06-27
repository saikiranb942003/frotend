import React from 'react';
import { TablePagination } from '@mui/material';

const UserPagination = ({
  page,
  setPage,
  rowsPerPage,
  setRowsPerPage,
  totalRows
}) => {
  const handleChangePage = (event, newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <TablePagination
      component="div"
      count={totalRows}
      page={page}
      onPageChange={handleChangePage}
      rowsPerPage={rowsPerPage}
      onRowsPerPageChange={handleChangeRowsPerPage}
      rowsPerPageOptions={[5, 10, 25]}
    />
  );
};

export default UserPagination;
