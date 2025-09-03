import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { useFavorites } from '../contexts/FavoritesContext';

const Card = styled.div`
  position: relative;
  width: 200px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s;
  background-color: #222;

  &:hover {
    transform: scale(1.05);
  }
`;

const PosterContainer = styled.div`
  height: 300px;
  overflow: hidden;
`;

const Poster = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const NoPoster = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #333;
  color: #aaa;
  font-size: 0.9rem;
  text-align: center;
  padding: 1rem;
`;

const Content = styled.div`
  padding: 1rem;
`;

const Title = styled.h3`
  font-size: 1rem;
  margin-bottom: 0.5rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Year = styled.p`
  font-size: 0.9rem;
  color: #aaa;
  margin-bottom: 0.5rem;
`;

const FavoriteButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.6);
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => (props.isFavorite ? '#e50914' : '#fff')};
  font-size: 1.2rem;
  transition: all 0.3s;

  &:hover {
    background: rgba(0, 0, 0, 0.8);
  }
`;

const DetailsButton = styled(Link)`
  display: block;
  width: 100%;
  padding: 0.5rem;
  background-color: #e50914;
  color: white;
  text-align: center;
  border: none;
  border-radius: 4px;
  margin-top: 0.5rem;
  font-weight: 500;
  transition: background-color 0.3s;

  &:hover {
    background-color: #b2070f;
  }
`;

const MovieCard = ({ movie }) => {
    const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
    const isMovieFavorite = isFavorite(movie.id);

    const handleFavoriteClick = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (isMovieFavorite) {
            removeFromFavorites(movie.id);
        } else {
            addToFavorites(movie);
        }
    };

    const posterUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : null;

    return (
        <Card>
            <PosterContainer>
                {posterUrl ? (
                    <Poster src={posterUrl} alt={movie.title} />
                ) : (
                    <NoPoster>Sem imagem disponível</NoPoster>
                )}
            </PosterContainer>
            <FavoriteButton
                isFavorite={isMovieFavorite}
                onClick={handleFavoriteClick}
                aria-label={isMovieFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
            >
                {isMovieFavorite ? <FaHeart /> : <FaRegHeart />}
            </FavoriteButton>
            <Content>
                <Title title={movie.title}>{movie.title}</Title>
                <Year>{movie.release_date ? new Date(movie.release_date).getFullYear() : 'Ano desconhecido'}</Year>
                <DetailsButton to={`/movie/${movie.id}`}>Ver Detalhes</DetailsButton>
            </Content>
        </Card>
    );
};

export default MovieCard;