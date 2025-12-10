import React from "react";
import type { User } from "../types";

interface UserTableProps {
  users: User[];
  handleEdit: (user: User) => void;
  handleDelete: (id: number) => Promise<void>;
}

const UserTable: React.FC<UserTableProps> = ({
  users,
  handleEdit,
  handleDelete,
}) => {
  if (users.length === 0) {
    return (
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={4}>No hay usuarios registrados.</td>
          </tr>
        </tbody>
      </table>
    );
  }

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Email</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td className="actions">
              <button onClick={() => handleEdit(user)} className="btn-edit">
                Editar
              </button>
              <button
                onClick={() => handleDelete(user.id!)}
                className="btn-danger"
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTable;
