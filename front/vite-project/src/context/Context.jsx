import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  useEffect(() => {
    if (user) fetchAppointments();
  }, [user]);

  const fetchAppointments = async () => {
    if (!user) return;

    try {
      const res = await axios.get("http://localhost:3000/appointments");
      const userAppointments = res.data.data
        .filter(turno => turno.user.id === user.id)
        .map(turno => ({
          id: turno.id,
          date: turno.date,
          time: turno.time,
          status: turno.status,
          userId: turno.user.id,
          user: { name: turno.user.name }
        }));

      setAppointments(userAppointments);
      localStorage.setItem("appointments", JSON.stringify(userAppointments));
    } catch (err) {
      console.error("Error cargando turnos:", err);
    }
  };

  const login = async (userData) => {
    setUser(userData);
    await fetchAppointments(); 
  };

  const logout = () => {
    setUser(null);
    setAppointments([]);
    localStorage.removeItem("appointments");
  };

  const addAppointment = (turno) => {
    setAppointments(prev => {
      const updated = [
        ...prev,
        {
          id: turno.id || new Date().getTime(),
          date: turno.date,
          time: turno.time,
          status: turno.status || "active",
          userId: user.id,
          user: { name: user.name }
        }
      ];
      localStorage.setItem("appointments", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <UserContext.Provider
      value={{
        user,
        appointments,
        login,
        logout,
        fetchAppointments,
        setAppointments,
        addAppointment
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
