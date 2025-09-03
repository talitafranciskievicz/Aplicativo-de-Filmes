import React from 'react';
import styled from 'styled-components';

const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 2rem 0;
  gap: 0.5rem;
`;

const PageButton = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  background-color: ${(props) => (props.active ? '#e50914' : '#333')};
  color: white;
  border-radius: 4px;
  font-weight: ${(props) => (props.active ? 'bold' : 'normal')};
  transition: background-color 0.3s;

  &:hover {
    background-color: ${(props) => (props.active ? '#b2070f' : '#444')};
  }

  &:disabled {
    background-color: #222;
    color: #666;
    cursor: not-allowed;
  }
`;

const PageInfo = styled.span`
  margin: 0 1rem;
  color: #aaa;
`;

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    const handlePageChange = (page) => {
        if (page !== currentPage && page > 0 && page <= totalPages) {
            onPageChange(page);
            window.scrollTo(0, 0);
        }
    };

    // Determine which page buttons to show
    const getPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;

        if (totalPages <= maxVisiblePages) {
            // Show all pages if there are fewer than maxVisiblePages
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Always show first page
            pages.push(1);

            // Calculate start and end of visible page range
            let start = Math.max(2, currentPage - 1);
            let end = Math.min(totalPages - 1, currentPage + 1);

            // Adjust if we're near the beginning
            if (currentPage <= 3) {
                end = Math.min(totalPages - 1, 4);
            }

            // Adjust if we're near the end
            if (currentPage >= totalPages - 2) {
                start = Math.max(2, totalPages - 3);
            }

            // Add ellipsis if needed at the beginning
            if (start > 2) {
                pages.push('...');
            }

            // Add visible page numbers
            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            // Add ellipsis if needed at the end
            if (end < totalPages - 1) {
                pages.push('...');
            }

            // Always show last page
            pages.push(totalPages);
        }

        return pages;
    };

    return (
        <PaginationContainer>
            <PageButton
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
            >
                Anterior
            </PageButton>

            {getPageNumbers().map((page, index) => (
                page === '...' ? (
                    <PageInfo key={`ellipsis-${index}`}>...</PageInfo>
                ) : (
                    <PageButton
                        key={page}
                        active={page === currentPage}
                        onClick={() => handlePageChange(page)}
                    >
                        {page}
                    </PageButton>
                )
            ))}

            <PageButton
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages || totalPages === 0}
            >
                Próxima
            </PageButton>
        </PaginationContainer>
    );
};

export default Pagination;