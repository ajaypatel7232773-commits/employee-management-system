import { createStore, applyMiddleware, compose } from 'redux';
import { composeWithDevTools } from 'redux-devtools-extension';
import { thunk as thunkMiddleware } from 'redux-thunk';
import rootReducer from './reducers';

const initialState = {};

const middleware = [thunkMiddleware];

// Safely compose enhancers: prefer redux-devtools, fall back to Redux compose
let enhancer;
try {
  enhancer = composeWithDevTools(applyMiddleware(...middleware));
} catch (e) {
  enhancer = compose(applyMiddleware(...middleware));
}

const store = createStore(rootReducer, initialState, enhancer);

export default store;