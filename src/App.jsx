import React from 'react';
import ReactDOM from 'react-dom';
import Filter from './components/Filter/Filter';
import UserList from './components/UserList/UserList';
import './App.css';

const App = () => {
  return (
    <div className="app-container">
      <h1 className="app-title">Список пользователей</h1>
      <Filter />
      <UserList />
    </div>
  );
};

export default App;
