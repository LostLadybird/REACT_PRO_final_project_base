import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
	user: Partial<User> | null;
	accessToken: string;
}

const createInitState = (): UserState => {
  const savedToken = localStorage.getItem('auth');
  
  return {
    user: null,
    accessToken: savedToken || '',
  };
};

export const userSlice = createSlice({
	name: 'user',
	initialState: createInitState(),
	reducers: {
		setAccessToken(state, action: PayloadAction<Pick<Token, 'accessToken'>>) {
			state.accessToken = action.payload.accessToken;
			localStorage.setItem('auth', action.payload.accessToken);
		},
		 clearUser(state) {
      state.user = null;
      state.accessToken = '';
      localStorage.removeItem('auth');
    },
		setUser: (state, action: PayloadAction<UserState['user']>) => {
			state.user = action.payload;
      localStorage.setItem('user', JSON.stringify(action.payload));
		},
	},
	selectors: {
		getUser: (state: UserState) => {
      if (state.user) {
        return state.user;
      }
      const savedUser = localStorage.getItem('user');

      if (savedUser) {
        return JSON.parse(savedUser);
      }
      
      return null;
    },
		getAccessToken: (state: UserState) => {
      if (state.accessToken) {
        return state.accessToken;
      }

      const savedToken = localStorage.getItem('auth');
      if (savedToken) {
        return savedToken;
      }
      
      return '';
    },
	},
});

export const userActions = userSlice.actions;
export const userSelectors = userSlice.selectors;
