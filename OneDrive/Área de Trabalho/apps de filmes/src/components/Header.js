import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #000;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
`;

const Logo = styled.h1`
  color: #e50914;
  font-size: 1.8rem;
`;

const Nav = styled.nav`
  display: flex;
  gap: 1.5rem;
`;

const NavLink = styled(Link)`
  color: #fff;
  font-weight: 500;
  transition: color 0.3s;

  &:hover {
    color: #e50914;
  }
`;

const Header = () => {
    return (
        <HeaderContainer>
            <Link to="/">
                <Logo>FilmeFlix</Logo>
            </Link>
            <Nav>
                <NavLink to="/">Início</NavLink>
                <NavLink to="/favorites">Favoritos</NavLink>
            </Nav>
        </HeaderContainer>
    );
};

export default Header;