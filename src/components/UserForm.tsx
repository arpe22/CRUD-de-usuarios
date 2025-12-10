import React from "react";
import type { User } from "../types";

interface UserFormProps {
  formData: User;
  isEditing: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  handleCancel: () => void;
}

const UserForm: React.FC<UserFormProps> = ({
  formData,
  isEditing,
  handleChange,
  handleSubmit,
  handleCancel,
}) => {
  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Nombre:</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Ej. Ariel Perez"
          required
        />
      </div>
      <div className="form-group">
        <label>Email:</label>
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Ej. ariel@test.com"
          required
        />
      </div>
      <div className="actions">
        <button type="submit" className="btn-primary">
          {isEditing ? "Actualizar" : "Agregar"}
        </button>
        {isEditing && (
          <button type="button" onClick={handleCancel} className="btn-cancel">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default UserForm;
