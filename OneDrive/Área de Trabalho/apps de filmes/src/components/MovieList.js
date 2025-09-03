import React from 'react';
import styled from 'styled-components';
import MovieCard from './MovieCard';

const ListContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  justify-content: center;
  padding: 1.5rem;
`;

const EmptyMessage = styled.div`
  text-align: center;
  padding: 2rem;
  color: #aaa;
  width: 100%;
`;

const MovieList = ({ movies }) => {
    if (!movies || movies.length === 0) {
        return <EmptyMessage>Nenhum filme encontrado.</EmptyMessage>;
    }

    return (
        <ListContainer>
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </ListContainer>
    );
};

export default MovieList;