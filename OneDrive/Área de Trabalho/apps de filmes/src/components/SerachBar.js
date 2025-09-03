import React, { useState } from 'react';
import styled from 'styled-components';
import { FaSearch } from 'react-icons/fa';

const SearchContainer = styled.div`
  display: flex;
  justify-content: center;
  padding: 2rem;
  background-color: #111;
`;

const SearchForm = styled.form`
  display: flex;
  width: 100%;
  max-width: 600px;
  position: relative;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  background-color: #333;
  color: white;
  outline: none;
  transition: background-color 0.3s;

  &:focus {
    background-color: #444;
  }

  &::placeholder {
    color: #aaa;
  }
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #aaa;
`;

const SearchButton = styled.button`
  padding: 0 1.5rem;
  background-color: #e50914;
  color: white;
  border: none;
  border-radius: 0 4px 4px 0;
  font-weight: bold;
  transition: background-color 0.3s;

  &:hover {
    background-color: #b2070f;
  }
`;

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    return (
        <SearchContainer>
            <SearchForm onSubmit={handleSubmit}>
                <SearchIcon>
                    <FaSearch />
                </SearchIcon>
                <SearchInput
                    type="text"
                    placeholder="Buscar filmes..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <SearchButton type="submit">Buscar</SearchButton>
            </SearchForm>
        </SearchContainer>
    );
};

export default SearchBar;