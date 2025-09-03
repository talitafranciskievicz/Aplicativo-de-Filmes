import React from 'react';
import styled from 'styled-components';

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  margin: 1rem 0;
  background-color: rgba(255, 0, 0, 0.1);
  border-radius: 8px;
`;

const ErrorTitle = styled.h3`
  color: #e50914;
  margin-bottom: 0.5rem;
`;

const ErrorText = styled.p`
  color: #fff;
  text-align: center;
`;

const ErrorMessage = ({ message }) => {
    return (
        <ErrorContainer>
            <ErrorTitle>Erro</ErrorTitle>
            <ErrorText>{message || 'Ocorreu um erro. Tente novamente mais tarde.'}</ErrorText>
        </ErrorContainer>
    );
};

export default ErrorMessage;