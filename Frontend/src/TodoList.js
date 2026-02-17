import { useEffect, useState } from "react";
import { getTodos, createTodo, updateTodo, deleteTodo } from "./api";
import {
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Snackbar,
  Alert,
  Typography,
  Card,
  CardContent,
  Box
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import DeleteIcon from "@mui/icons-material/Delete";

export default function TodoList() {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { loadTodos(); }, []);

  const loadTodos = async () => {
    const res = await getTodos();
    setTodos(res.data);
  };

  const addOrUpdateTodo = async () => {
    if (!task) return;

    if (editingId) {
      await updateTodo(editingId, { title: task, description, completed: false });
      setSnackbarMessage("Task updated successfully!");
      setEditingId(null);
    } else {
      await createTodo({ title: task, description, completed: false });
      setSnackbarMessage("Task added successfully!");
    }

    setSnackbarOpen(true);
    setTask(""); 
    setDescription("");
    loadTodos();
  };

  const startEdit = (todo) => {
    setTask(todo.title);
    setDescription(todo.description);
    setEditingId(todo.id);
  };

  const toggleStatus = async (todo) => {
    await updateTodo(todo.id, { ...todo, completed: !todo.completed });
    setSnackbarMessage(todo.completed ? "Task marked as pending!" : "Task marked as completed!");
    setSnackbarOpen(true);
    loadTodos();
  };

  const removeTodo = async (id) => {
    await deleteTodo(id);
    setSnackbarMessage("Task deleted successfully!");
    setSnackbarOpen(true);
    loadTodos();
  };

  return (
    <Box sx={{ p: 4, backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      
      {/* ✅ Add/Update Task Form at the top */}
      <Card sx={{ mb: 4, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            {editingId ? "Update Task" : "Add Task"}
          </Typography>
          <TextField
            label="Task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            margin="normal"
          />
          <Button
            onClick={addOrUpdateTodo}
            variant="contained"
            color={editingId ? "info" : "success"}
            sx={{ mt: 2, borderRadius: "20px", fontWeight: "bold" }}
            fullWidth
          >
            {editingId ? "Update Task" : "Add Task"}
          </Button>
        </CardContent>
      </Card>

      {/* ✅ Todo List below the form */}
      <Card sx={{ boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" align="center" gutterBottom>
            Todo List
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#1976d2" }}>
                  <TableCell sx={{ color: "white" }}>ID</TableCell>
                  <TableCell sx={{ color: "white" }}>Task</TableCell>
                  <TableCell sx={{ color: "white" }}>Description</TableCell>
                  <TableCell sx={{ color: "white" }}>Status</TableCell>
                  <TableCell sx={{ color: "white" }}>Created At</TableCell>
                  <TableCell sx={{ color: "white" }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {todos.map((todo) => (
                  <TableRow key={todo.id} hover>
                    <TableCell>{todo.id}</TableCell>
                    <TableCell>{todo.title}</TableCell>
                    <TableCell>{todo.description}</TableCell>
                    <TableCell>
                      <Typography color={todo.completed ? "green" : "orange"}>
                        {todo.completed ? "Completed" : "Pending"}
                      </Typography>
                    </TableCell>
                    <TableCell>{new Date(todo.createdAt).toLocaleString()}</TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", gap: 1 }}>
                        <Button
                          variant="contained"
                          startIcon={<EditIcon />}
                          onClick={() => startEdit(todo)}
                          sx={{
                            background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
                            borderRadius: "20px",
                            color: "white",
                            fontWeight: "bold",
                            px: 2,
                            "&:hover": {
                              background: "linear-gradient(45deg, #1976d2 30%, #0d47a1 90%)"
                            }
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="contained"
                          startIcon={<PendingActionsIcon />}
                          onClick={() => toggleStatus(todo)}
                          sx={{
                            background: "linear-gradient(45deg, #9c27b0 30%, #e040fb 90%)",
                            borderRadius: "20px",
                            color: "white",
                            fontWeight: "bold",
                            px: 2,
                            "&:hover": {
                              background: "linear-gradient(45deg, #7b1fa2 30%, #6a1b9a 90%)"
                            }
                          }}
                        >
                          {todo.completed ? "Mark Pending" : "Mark Completed"}
                        </Button>
                        <Button
                          variant="contained"
                          startIcon={<DeleteIcon />}
                          onClick={() => removeTodo(todo.id)}
                          sx={{
                            background: "linear-gradient(45deg, #f44336 30%, #ff1744 90%)",
                            borderRadius: "20px",
                            color: "white",
                            fontWeight: "bold",
                            px: 2,
                            "&:hover": {
                              background: "linear-gradient(45deg, #d32f2f 30%, #b71c1c 90%)"
                            }
                          }}
                        >
                          Delete
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Snackbar Popup */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity="success"
          sx={{ width: "100%", backgroundColor: "white", color: "black" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
