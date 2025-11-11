import { createContext, useReducer, useContext, ReactNode } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

type Pagination = {
  currentPage: number;
  totalPages: number;
  perPage: number;
  totalItems: number;
};

type State = {
  users: User[];
  pagination: Pagination;
  loading: boolean;
};

type Action =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_USERS"; payload: { users: User[]; pagination: Pagination } }
  | { type: "SET_PAGE"; payload: number };

const initialState: State = {
  users: [],
  pagination: { currentPage: 1, totalPages: 1, perPage: 10, totalItems: 0 },
  loading: false,
};

function usersReducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_USERS":
      return {
        ...state,
        users: action.payload.users,
        pagination: action.payload.pagination,
        loading: false,
      };
    case "SET_PAGE":
      return {
        ...state,
        pagination: { ...state.pagination, currentPage: action.payload },
      };
    default:
      return state;
  }
}

type UsersContextType = {
  state: State;
  dispatch: React.Dispatch<Action>;
};

const UsersContext = createContext<UsersContextType | undefined>(undefined);

export function UsersProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(usersReducer, initialState);

  return (
    <UsersContext.Provider value={{ state, dispatch }}>
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  const context = useContext(UsersContext);
  if (!context)
    throw new Error("useUsers deve ser usado dentro de um UsersProvider");
  return context;
}
