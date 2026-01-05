import { styled } from '@linaria/react';
import './App.css';

const StyledApp = styled.div`
    display: flex;
    min-height: 100vh;
    line-height: 1.1;
    text-align: center;
    flex-direction: column;
    justify-content: center;
    color: red;
`

const App = () => {
  return (
    <StyledApp>
      <h1>Rsbuild with React</h1>
      <p>Start building amazing things with Rsbuild.</p>
    </StyledApp>
  );
};

export default App;
