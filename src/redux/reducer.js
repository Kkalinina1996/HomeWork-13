const initialState = {
  users: [
    { id: 1, name: 'Anna' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Viktor' },
    { id: 4, name: 'Johny' },
    { id: 5, name: 'Alice' },
  ],
  filter: '',
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload,
      };
    default:
      return state;
  }
}

export default reducer;
