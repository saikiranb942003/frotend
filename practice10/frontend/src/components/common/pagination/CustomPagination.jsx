import React from 'react';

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

  const containerStyle = {
    textAlign: 'center',
    marginTop: '20px',
  };

  const buttonStyle = {
    margin: '0 4px',
    padding: '6px 10px',
    fontSize: '14px',
    border: '1px solid #ccc',
    background: '#fff',
    cursor: 'pointer',
  };

  const activeButtonStyle = {
    ...buttonStyle,
    background: '#007bff',
    color: '#fff',
    borderColor: '#007bff',
    fontWeight: 'bold',
  };

  const disabledButtonStyle = {
    ...buttonStyle,
    opacity: 0.6,
    cursor: 'not-allowed',
  };

  return (
    <div style={containerStyle}>
      <button
        onClick={handlePrev}
        disabled={page === 0}
        style={page === 0 ? disabledButtonStyle : buttonStyle}
      >
        Prev
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => handlePageClick(p)}
          style={page === p ? activeButtonStyle : buttonStyle}
        >
          {p + 1}
        </button>
      ))}

      <button
        onClick={handleNext}
        disabled={page === totalPages - 1}
        style={page === totalPages - 1 ? disabledButtonStyle : buttonStyle}
      >
        Next
      </button>
    </div>
  );
};

export default CustomPagination;
