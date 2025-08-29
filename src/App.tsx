import React from 'react';
import Layout from './components/Layout';
import './App.css'
import { ConfigDataProvider } from './contexts/configData';
const App: React.FC = () => {

  return (

    <ConfigDataProvider>
      <Layout />
    </ConfigDataProvider>
  );
};


export default App;
