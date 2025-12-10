import { useEffect, useState } from "react";
import { userService } from "../services/userService";
import type { User } from "../types";

// Estado inicial para limpiar o iniciar el formulario
const initialFormData: User = { name: "", email: "" };

export const useUserCrud = () => {
  // Estados principales
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Estados del formulario
  const [formData, setFormData] = useState<User>(initialFormData);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Lógica de carga de usuarios (READ)
  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await userService.getAll();
      setUsers(data);
      setError(null);
    } catch (err) {
      setError(
        "No se pudo conectar con el backend. Asegúrate de que esté corriendo."
      );
    } finally {
      setLoading(false);
    }
  };

  // Cargar usuarios al montar el componente
  useEffect(() => {
    loadUsers();
  }, []);

  // Manejo de cambios en los inputs del formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Envío del formulario (CREATE/UPDATE)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing && formData.id) {
        await userService.update(formData); // UPDATE
      } else {
        await userService.add(formData); // CREATE (con el ajuste de ID dummy)
      }
      // Resetear formulario y recargar lista
      handleCancel();
      loadUsers();
    } catch (err) {
      alert("Error al guardar el usuario");
    }
  };

  // Preparar formulario para edición
  const handleEdit = (user: User) => {
    setFormData(user);
    setIsEditing(true);
  };

  // Eliminar usuario (DELETE)
  const handleDelete = async (id: number) => {
    if (!confirm("¿Estás seguro de eliminar este usuario?")) return;
    try {
      await userService.delete(id);
      loadUsers(); // Recargar lista
    } catch (err) {
      alert("Error al eliminar");
    }
  };

  // Cancelar edición y resetear formulario
  const handleCancel = () => {
    setIsEditing(false);
    setFormData(initialFormData);
  };

  // Retornamos todos los estados y funciones que el componente App necesita
  return {
    users,
    loading,
    error,
    formData,
    isEditing,
    handleChange,
    handleSubmit,
    handleEdit,
    handleDelete,
    handleCancel,
  };
};
