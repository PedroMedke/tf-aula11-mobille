import { useEffect } from "react";
import { useUsers } from "../contexts/UsersProvider";

export default function UsersList() {
  const { state, dispatch } = useUsers();

  useEffect(() => {
    dispatch({ type: "SET_LOADING", payload: true });
    // Simula API
    setTimeout(() => {
      dispatch({
        type: "SET_USERS",
        payload: {
          users: [
            { id: 1, name: "Pedro", email: "pedro@email.com" },
            { id: 2, name: "Maria", email: "maria@email.com" },
          ],
          pagination: {
            currentPage: 1,
            totalPages: 2,
            perPage: 10,
            totalItems: 20,
          },
        },
      });
    }, 1000);
  }, [dispatch]);

  if (state.loading) return <p>Carregando...</p>;

  return (
    <div>
      <h2>Usuários</h2>
      <ul>
        {state.users.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
      <p>
        Página {state.pagination.currentPage} de {state.pagination.totalPages}
      </p>
    </div>
  );
}
