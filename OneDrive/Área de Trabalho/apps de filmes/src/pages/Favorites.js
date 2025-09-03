import React from 'react';
import styled from 'styled-components';
import { useFavorites } from '../contexts/FavoritesContext';
import MovieList from '../components/MovieList';

const FavoritesContainer = styled.div`
  min-height: calc(100vh - 70px);
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 2rem;
  text-align: center;
  color: #e50914;
`;

const EmptyMessage = styled.div`
  text-align: center;
  padding: 3rem;
  color: #aaa;
  font-size: 1.2rem;
`;

const Favorites = () => {
    const { favorites } = useFavorites();

    return (
        <FavoritesContainer>
            <Title>Meus Filmes Favoritos</Title>

            {favorites.length === 0 ? (
                <EmptyMessage>
                    Você ainda não adicionou nenhum filme aos favoritos.
                </EmptyMessage>
            ) : (
                <MovieList movies={favorites} />
            )}
        </FavoritesContainer>
    );
};

export default Favorites;