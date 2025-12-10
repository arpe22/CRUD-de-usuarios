import "./App.css";
import { useUserCrud } from "./hooks/useUserCrud";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";

function App() {
  const {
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
  } = useUserCrud();

  return (
    <div className="container">
      <h1>Gestión de Usuarios</h1>

      {/* Componente Formulario (CREATE/UPDATE) */}
      <UserForm
        formData={formData}
        isEditing={isEditing}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        handleCancel={handleCancel}
      />

      {/* Mensajes de estado */}
      {loading && <p>Cargando usuarios...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Componente Tabla (READ/DELETE) */}
      {!loading && !error && (
        <UserTable
          users={users}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;
