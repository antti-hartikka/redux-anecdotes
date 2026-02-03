import anecdoteService from '../services/anecdotes'

const getId = () => (100000 * Math.random()).toFixed(0)

const asObject = (anecdote) => {
  return {
    content: anecdote,
    id: getId(),
    votes: 0
  }
}

const reducer = (state = [], action) => {
  console.log('state now: ', state)
  console.log('action', action)

  switch (action.type) {
    case 'VOTE':
      state = state
        .map(anecdote => {
        if (anecdote.id === action.id) {
          anecdote.votes = anecdote.votes + 1
        }
        return anecdote
      })
        .sort((a, b) => b.votes - a.votes)
      return state

    case 'NEW_ANECDOTE':
      state = state.concat(action.content)
      return state

    case 'INIT_ANECDOTES':
      state = action.data.sort((a, b) => b.votes - a.votes)
      return state
  }

  return state
}

export const createAnecdote = (anecdote) => {
  return async dispatch => {
    const res = await anecdoteService.postOne(asObject(anecdote))
    dispatch({
      type : 'NEW_ANECDOTE',
      content: res.data
    })
  }
}

export const createVote = (id) => {
  return async dispatch => {
    await anecdoteService.vote(id)
    dispatch({
      type: 'VOTE',
      id: id
    })
  }
}

export const createAnecdoteInit = () => {
  return async dispatch => {
    const anecdotes = await anecdoteService.getAll()
    dispatch({
      type: 'INIT_ANECDOTES',
      data: anecdotes
    })
  }
}

export default reducer