import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaHeart, FaRegHeart, FaArrowLeft, FaStar } from 'react-icons/fa';
import { getMovieDetails } from '../services/api';
import { useFavorites } from '../contexts/FavoritesContext';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const DetailsContainer = styled.div`
  min-height: calc(100vh - 70px);
  padding: 2rem;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  color: #aaa;
  font-size: 1rem;
  margin-bottom: 1.5rem;
  cursor: pointer;
  transition: color 0.3s;

  &:hover {
    color: #e50914;
  }
`;

const MovieContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;

  @media (min-width: 768px) {
    flex-direction: row;
  }
`;

const PosterContainer = styled.div`
  flex: 0 0 300px;
  height: 450px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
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
  font-size: 1rem;
  text-align: center;
  padding: 1rem;
`;

const InfoContainer = styled.div`
  flex: 1;
`;

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const FavoriteButton = styled.button`
  background: none;
  border: none;
  color: ${(props) => (props.isFavorite ? '#e50914' : '#aaa')};
  font-size: 1.5rem;
  cursor: pointer;
  transition: color 0.3s, transform 0.2s;

  &:hover {
    color: #e50914;
    transform: scale(1.1);
  }
`;

const Year = styled.span`
  font-size: 1.2rem;
  color: #aaa;
  font-weight: normal;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1rem 0;
  color: #f5c518;
`;

const GenreList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const Genre = styled.span`
  background-color: #333;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.9rem;
`;

const InfoSection = styled.div`
  margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h3`
  font-size: 1.2rem;
  color: #e50914;
  margin-bottom: 0.5rem;
  border-bottom: 1px solid #333;
  padding-bottom: 0.5rem;
`;

const Overview = styled.p`
  line-height: 1.6;
  color: #ddd;
`;

const CreditsList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 0.5rem;
`;

const CreditItem = styled.div`
  font-size: 0.9rem;
`;

const CreditName = styled.span`
  color: #fff;
  font-weight: 500;
`;

const CreditRole = styled.span`
  color: #aaa;
  display: block;
  font-size: 0.8rem;
`;

const MovieDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();

    useEffect(() => {
        const fetchMovieDetails = async () => {
            setLoading(true);
            setError(null);

            try {
                const data = await getMovieDetails(id);
                setMovie(data);
            } catch (err) {
                setError('Não foi possível carregar os detalhes do filme. Tente novamente mais tarde.');
                console.error('Error fetching movie details:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchMovieDetails();
    }, [id]);

    const handleFavoriteClick = () => {
        if (isFavorite(movie.id)) {
            removeFromFavorites(movie.id);
        } else {
            const movieToAdd = {
                id: movie.id,
                title: movie.title,
                poster_path: movie.poster_path,
                release_date: movie.release_date,
                vote_average: movie.vote_average
            };
            addToFavorites(movieToAdd);
        }
    };

    const handleBackClick = () => {
        navigate(-1);
    };

    if (loading) return <Loading />;
    if (error) return <ErrorMessage message={error} />;
    if (!movie) return null;

    const posterUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : null;

    const director = movie.credits?.crew?.find(person => person.job === 'Director');
    const cast = movie.credits?.cast?.slice(0, 10) || [];
    const isMovieFavorite = isFavorite(movie.id);

    return (
        <DetailsContainer>
            <BackButton onClick={handleBackClick}>
                <FaArrowLeft /> Voltar
            </BackButton>

            <MovieContainer>
                <PosterContainer>
                    {posterUrl ? (
                        <Poster src={posterUrl} alt={movie.title} />
                    ) : (
                        <NoPoster>Sem imagem disponível</NoPoster>
                    )}
                </PosterContainer>

                <InfoContainer>
                    <Title>
                        {movie.title}
                        {movie.release_date && (
                            <Year>({new Date(movie.release_date).getFullYear()})</Year>
                        )}
                        <FavoriteButton
                            isFavorite={isMovieFavorite}
                            onClick={handleFavoriteClick}
                            aria-label={isMovieFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                        >
                            {isMovieFavorite ? <FaHeart /> : <FaRegHeart />}
                        </FavoriteButton>
                    </Title>

                    {movie.vote_average > 0 && (
                        <Rating>
                            <FaStar /> {movie.vote_average.toFixed(1)} / 10
                        </Rating>
                    )}

                    {movie.genres && movie.genres.length > 0 && (
                        <GenreList>
                            {movie.genres.map(genre => (
                                <Genre key={genre.id}>{genre.name}</Genre>
                            ))}
                        </GenreList>
                    )}

                    {movie.overview && (
                        <InfoSection>
                            <SectionTitle>Sinopse</SectionTitle>
                            <Overview>{movie.overview}</Overview>
                        </InfoSection>
                    )}

                    {director && (
                        <InfoSection>
                            <SectionTitle>Direção</SectionTitle>
                            <CreditItem>
                                <CreditName>{director.name}</CreditName>
                            </CreditItem>
                        </InfoSection>
                    )}

                    {cast.length > 0 && (
                        <InfoSection>
                            <SectionTitle>Elenco Principal</SectionTitle>
                            <CreditsList>
                                {cast.map(person => (
                                    <CreditItem key={person.id}>
                                        <CreditName>{person.name}</CreditName>
                                        <CreditRole>{person.character}</CreditRole>
                                    </CreditItem>
                                ))}
                            </CreditsList>
                        </InfoSection>
                    )}
                </InfoContainer>
            </MovieContainer>
        </DetailsContainer>
    );
};

export default MovieDetails;