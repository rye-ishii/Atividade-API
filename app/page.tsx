"use client";
import { useEffect, useState } from "react";
import { getTasks, addTask, updateTask, deleteTask } from "./actions/tasks";

interface Task {
  id: number;
  title: string;
  description?: string;
  status: "pendente" | "concluída";
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [filter, setFilter] = useState("todas");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    setLoading(true);
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error("Erro ao carregar tarefas:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddTask() {
    if (!newTitle.trim()) return;
    setLoading(true);
    try {
      
      await addTask({ title: newTitle, description: newDescription || undefined });
      setNewTitle("");
      setNewDescription("");
      await loadTasks();
    } catch (error) {
      console.error("Erro ao adicionar tarefa:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleToggleStatus(task: Task) {
    setLoading(true);
    try {
      const newStatus = task.status === "pendente" ? "concluída" : "pendente";
      await updateTask(task.id, { status: newStatus });
      await loadTasks();
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: number) {
    setLoading(true);
    try {
      await deleteTask(id);
      await loadTasks();
    } catch (error) {
      console.error("Erro ao deletar tarefa:", error);
    } finally {
      setLoading(false);
    }
  }

  function startEdit(task: Task) {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditDescription(task.description ?? "");
  }

  async function saveEdit() {
    if (!editingTask || !editTitle.trim()) return;
    setLoading(true);
    try {
      
      await updateTask(editingTask.id, { title: editTitle, description: editDescription || undefined });
      setEditingTask(null);
      setEditTitle("");
      setEditDescription("");
      await loadTasks();
    } catch (error) {
      console.error("Erro ao editar tarefa:", error);
    } finally {
      setLoading(false);
    }
  }

  function cancelEdit() {
    setEditingTask(null);
    setEditTitle("");
    setEditDescription("");
  }

  const filteredTasks =
    filter === "todas" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <div
      style={{
        background: "linear-gradient(180deg, #0b0b0d 0%, #16151a 100%)",
        minHeight: "100vh",
        padding: "40px 20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        color: "#e2e2e2",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 800,
          background: "#1a1a1d",
          borderRadius: "16px",
          boxShadow: "0 0 20px rgba(124, 58, 237, 0.2)",
          padding: "30px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#c084fc",
            fontSize: "2.2rem",
            marginBottom: "22px",
            fontWeight: "bold",
          }}
        >
          🌙 Lista de Tarefas
        </h1>

        
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 200px",
            gap: "12px",
            marginBottom: "18px",
            alignItems: "start",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <input
              placeholder="Título da tarefa..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAddTask()}
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: "10px",
                border: "1px solid #333",
                background: "#0f0f12",
                color: "#fff",
                fontSize: "16px",
                outline: "none",
                transition: "border 0.2s, box-shadow 0.2s",
              }}
              onFocus={(e) => {
                e.currentTarget.style.border = "1px solid #9d4edd";
                e.currentTarget.style.boxShadow = "0 0 8px #7c3aed55";
              }}
              onBlur={(e) => {
                e.currentTarget.style.border = "1px solid #333";
                e.currentTarget.style.boxShadow = "none";
              }}
              disabled={loading}
            />
            <textarea
              placeholder="Descrição (opcional)..."
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              rows={3}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "10px",
                border: "1px solid #333",
                background: "#0f0f12",
                color: "#ddd",
                fontSize: "14px",
                resize: "vertical",
                outline: "none",
              }}
              onFocus={(e) => {
                e.currentTarget.style.border = "1px solid #9d4edd";
                e.currentTarget.style.boxShadow = "0 0 8px #7c3aed55";
              }}
              onBlur={(e) => {
                e.currentTarget.style.border = "1px solid #333";
                e.currentTarget.style.boxShadow = "none";
              }}
              disabled={loading}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start" }}>
            <button
              onClick={handleAddTask}
              disabled={loading}
              style={{
                padding: "12px 18px",
                background: "#7c3aed",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "600",
                transition: "all 0.15s ease-in-out",
              }}
              onMouseOver={(e) => (e.currentTarget.style.background = "#9d4edd")}
              onMouseOut={(e) => (e.currentTarget.style.background = "#7c3aed")}
            >
              {loading ? "⏳" : " Adicionar"}
            </button>

            <div style={{ marginTop: "6px", display: "flex", gap: "8px", alignItems: "center" }}>
              <label style={{ fontWeight: "600", color: "#cfc6ff" }}>Filtrar</label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                style={{
                  padding: "8px 10px",
                  borderRadius: "8px",
                  border: "1px solid #333",
                  background: "#0f0f12",
                  color: "#e2e2e2",
                  fontSize: "14px",
                }}
                disabled={loading}
              >
                <option value="todas"> Todas</option>
                <option value="pendente"> Pendentes</option>
                <option value="concluída"> Concluídas</option>
              </select>
            </div>
          </div>
        </div>

       
        {loading && tasks.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <p>Carregando tarefas...</p>
          </div>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {filteredTasks.map((task) => (
              <li
                key={task.id}
                style={{
                  background: "#121214",
                  borderRadius: "12px",
                  marginBottom: "12px",
                  padding: "14px 18px",
                  border: editingTask?.id === task.id ? "1px solid #9d4edd" : "1px solid #2c2c2f",
                  boxShadow: editingTask?.id === task.id ? "0 0 10px rgba(157, 78, 221, 0.22)" : "0 6px 18px rgba(0,0,0,0.4)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  transition: "transform 0.18s ease, box-shadow 0.18s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}>
                {editingTask?.id === task.id ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px", flex: 1, marginRight: "12px" }}>
                    <input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px 12px",
                        borderRadius: "8px",
                        background: "#0f0f12",
                        color: "#fff",
                        border: "1px solid #444",
                        outline: "none",
                        fontSize: "15px",
                      }}
                      onKeyPress={(e) => e.key === "Enter" && saveEdit()}
                      disabled={loading}
                    />
                    <textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      rows={3}
                      style={{
                        width: "100%",
                        padding: "10px 12px",
                        borderRadius: "8px",
                        background: "#0f0f12",
                        color: "#ddd",
                        border: "1px solid #444",
                        fontSize: "14px",
                        resize: "vertical",
                      }}
                      disabled={loading}
                    />
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        onClick={saveEdit}
                        style={{
                          background: "#16a34a",
                          border: "none",
                          borderRadius: "8px",
                          padding: "8px 12px",
                          color: "white",
                          cursor: "pointer",
                          fontWeight: "700",
                        }}
                      >
                        Salvar
                      </button>
                      <button
                        onClick={cancelEdit}
                        style={{
                          background: "#6b7280",
                          border: "none",
                          borderRadius: "8px",
                          padding: "8px 12px",
                          color: "white",
                          cursor: "pointer",
                          fontWeight: "700",
                        }}
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div style={{ flex: 1, marginRight: "12px" }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "6px" }}>
                        <span
                          style={{
                            textDecoration: task.status === "concluída" ? "line-through" : "none",
                            color: task.status === "concluída" ? "#888" : "#e2e2e2",
                            fontSize: "16px",
                            fontWeight: 700,
                          }}
                        >
                          {task.title}
                        </span>
                        <span style={{ fontSize: "12px", color: "#9b9b9b", background: "#0f0f12", padding: "4px 8px", borderRadius: "999px", border: "1px solid #262626" }}>
                          {task.status === "pendente" ? "Pend." : "Concl."}
                        </span>
                      </div>

                      {task.description && (
                        <p style={{ margin: 0, color: "#bfbfbf", fontSize: "14px", lineHeight: 1.4 }}>
                          {task.description}
                        </p>
                      )}
                    </div>

                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <button
                        onClick={() => handleToggleStatus(task)}
                        style={{
                          background: task.status === "pendente" ? "#2563eb" : "#facc15",
                          border: "none",
                          borderRadius: "8px",
                          padding: "8px 12px",
                          cursor: "pointer",
                          fontWeight: 700,
                          color: task.status === "pendente" ? "#fff" : "#000",
                        }}
                      >
                        {task.status === "pendente" ? " Concluir" : " Reabrir"}
                      </button>
                      <button
                        onClick={() => startEdit(task)}
                        style={{
                          background: "#7c3aed",
                          border: "none",
                          borderRadius: "8px",
                          padding: "8px 12px",
                          cursor: "pointer",
                          color: "white",
                          fontWeight: 700,
                        }}
                      >
                         Editar
                      </button>
                      <button
                        onClick={() => handleDelete(task.id)}
                        style={{
                          background: "#dc2626",
                          border: "none",
                          borderRadius: "8px",
                          padding: "8px 12px",
                          cursor: "pointer",
                          color: "white",
                          fontWeight: 700,
                        }}
                      >
                         Excluir
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}

        {filteredTasks.length === 0 && !loading && (
          <div style={{ textAlign: "center", padding: "40px", color: "#888", fontSize: "18px" }}>
            {filter === "todas"
              ? " Nenhuma tarefa ainda. Comece adicionando uma!"
              : ` Nenhuma tarefa ${filter === "pendente" ? "pendente" : "concluída"} encontrada.`}
          </div>
        )}
      </div>
    </div>
  );
}
