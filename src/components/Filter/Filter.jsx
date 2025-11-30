import React from 'react';
import { connect } from 'react-redux';
import { setFilter } from '../../redux/action';
import styles from './Filter.module.css';

const Filter = ({ setFilter }) => {
  const handleChange = (e) => {
    setFilter(e.target.value);
  };

  return (
    <div className={styles.filterContainer}>
      <input
        className={styles.filterInput}
        type="text"
        placeholder="Фильтровать пользователей..."
        onChange={handleChange}
      />
    </div>
  );
};

const mapDispatchToProps = {
  setFilter,
};

export default connect(null, mapDispatchToProps)(Filter);
