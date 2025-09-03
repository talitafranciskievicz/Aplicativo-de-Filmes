import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import SearchBar from '../components/SerachBar';
import MovieList from '../components/MovieList';
import Pagination from '../components/Pagination';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { getMovies, getPopularMovies } from '../services/api';

const HomeContainer = styled.div`
  min-height: calc(100vh - 70px);
`;

const ResultsInfo = styled.div`
  padding: 1rem 2rem;
  color: #aaa;
  text-align: center;
`;

const SectionTitle = styled.h2`
  padding: 1rem 2rem;
  color: #e50914;
  text-align: center;
  margin-top: 1rem;
`;

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [totalPages, setTotalPages] = useState(0);
    const [totalResults, setTotalResults] = useState(0);

    const location = useLocation();
    const navigate = useNavigate();

    const queryParams = new URLSearchParams(location.search);
    const query = queryParams.get('query') || '';
    const page = parseInt(queryParams.get('page') || '1', 10);

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true);
            setError(null);

            try {
                let data;
                if (query) {

                    data = await getMovies(query, page);
                } else {

                    data = await getPopularMovies(page);
                }
                setMovies(data.results);
                setTotalPages(data.total_pages);
                setTotalResults(data.total_results);
            } catch (err) {
                setError('Não foi possível carregar os filmes. Tente novamente mais tarde.');
                console.error('Error fetching movies:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, [query, page]);

    const handleSearch = (searchQuery) => {
        navigate(`/?query=${encodeURIComponent(searchQuery)}&page=1`);
    };

    const handlePageChange = (newPage) => {
        if (query) {
            navigate(`/?query=${encodeURIComponent(query)}&page=${newPage}`);
        } else {
            navigate(`/?page=${newPage}`);
        }
    };

    return (
        <HomeContainer>
            <SearchBar onSearch={handleSearch} />

            {query && !loading && !error && (
                <ResultsInfo>
                    {totalResults > 0
                        ? `Encontrados ${totalResults} resultados para "${query}"`
                        : `Nenhum resultado encontrado para "${query}"`}
                </ResultsInfo>
            )}

            {!query && !loading && !error && (
                <SectionTitle>Filmes Populares</SectionTitle>
            )}

            {loading ? (
                <Loading />
            ) : error ? (
                <ErrorMessage message={error} />
            ) : (
                <>
                    <MovieList movies={movies} />
                    {totalPages > 1 && (
                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                        />
                    )}
                </>
            )}
        </HomeContainer>
    );
};

export default Home;