const reducer = (state = '', action) => {
  switch (action.type) {
    case 'NEW_NOTIFICATION':
      state = action.content
      return state
    case 'EMPTY_NOTIFICATION':
      state = ''
      return state
    default:
      return state
  }
}

let timeoutId = -1

export const setNotification = (content, seconds) => {
  return async dispatch => {
    const millis = seconds * 1000
    dispatch({
      type: 'NEW_NOTIFICATION',
      content: content
    })
    if (timeoutId !== -1) clearTimeout(timeoutId)
    timeoutId = setTimeout(() => {
      timeoutId = -1
      dispatch({
        type: 'EMPTY_NOTIFICATION'
      })
    }, millis)
  }
}

export default reducer