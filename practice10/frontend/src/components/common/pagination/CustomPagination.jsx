import React from 'react';
import '../styles/CustomPagination.css';

const CustomPagination = ({ page, setPage, rowsPerPage, totalRows }) => {
  const totalPages = Math.ceil(totalRows / rowsPerPage);

  const handlePrev = () => {
    if (page > 0) setPage(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages - 1) setPage(page + 1);
  };

  const handlePageClick = (pageIndex) => {
    setPage(pageIndex);
  };

  const pages = [...Array(totalPages).keys()];

  return (
    <div className="pagination-container">
      <button
        onClick={handlePrev}
        disabled={page === 0}
        className={`pagination-button ${page === 0 ? 'pagination-button-disabled' : ''}`}
      >
        Prev
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => handlePageClick(p)}
          className={`pagination-button ${page === p ? 'pagination-button-active' : ''}`}
        >
          {p + 1}
        </button>
      ))}

      <button
        onClick={handleNext}
        disabled={page === totalPages - 1}
        className={`pagination-button ${page === totalPages - 1 ? 'pagination-button-disabled' : ''}`}
      >
        Next
      </button>
    </div>
  );
};

export default CustomPagination;
