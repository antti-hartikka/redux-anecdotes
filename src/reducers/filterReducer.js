const reducer = (state = '', action) => {
  if (action.type === 'SET_FILTER') {
    state = action.content
    return state
  }
  return state
}

export const setFilter = (filter) => {
  return {
    type: 'SET_FILTER',
    content: filter
  }
}

export default reducer