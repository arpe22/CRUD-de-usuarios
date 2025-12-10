import type { User } from "../types";

const API_URL = "http://localhost:3000/api/users";

export const userService = {
  // GET /api/users/all
  getAll: async (): Promise<User[]> => {
    const response = await fetch(`${API_URL}/all`);
    if (!response.ok) throw new Error("Error al obtener usuarios");
    const data = await response.json();
    return data.users;
  },

  // POST /api/users/add
  add: async (user: User): Promise<void> => {
    const payload = {
      user: {
        id: -1, //ID temporal para pasar la validación
        name: user.name,
        email: user.email,
        created: new Date(),
      },
    };

    const response = await fetch(`${API_URL}/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Error del servidor al crear:", errorText);
      throw new Error(`Error al crear usuario: ${errorText}`);
    }
  },

  // PUT /api/users/update
  update: async (user: User): Promise<void> => {
    const response = await fetch(`${API_URL}/update`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      // IMPORTANTE: El backend espera { user: { ... } }
      body: JSON.stringify({ user }),
    });
    if (!response.ok) throw new Error("Error al actualizar usuario");
  },

  // DELETE /api/users/delete/:id
  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_URL}/delete/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Error al eliminar usuario");
  },
};
