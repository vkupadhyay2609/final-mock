
import React, { createContext, useEffect, useState } from 'react'

export let contextAPI = createContext();

const AuthContext = ({ children }) => {

  const [user, setUser] = useState({
    users: [],
    tasks: [],
    user: null,
    flag: false
  });

  // Fetch all users

  useEffect(() => {

    fetch("http://localhost:3000/users")
      .then(v => v.json())
      .then(data => {
        setUser(p => ({
          ...p,
          users: data,
          flag: true
        }));
      })
      .catch(error => {
        console.log(error);
        setUser(p => ({
          ...p,
          flag: true
        }));
      });

  }, []);


  // Restore saved user after refresh

  useEffect(() => {

    let savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser) {
      setUser(p => ({
        ...p,
        user: savedUser
      }));
    }

  }, []);


  // Fetch logged-in user's tasks

  useEffect(() => {

    if (user.user) {

      let taskIds = user.user.task || [];

      Promise.all(
        taskIds.map(id =>
          fetch(`http://localhost:3000/tasks/${id}`)
            .then(v => {
              if (!v.ok) {
                throw new Error("Task not found");
              }
              return v.json();
            })
        )
      )
        .then(data => {
          setUser(p => ({
            ...p,
            tasks: data
          }));
        })
        .catch(error => {
          console.log(error);
        });

    } else {

      setUser(p => ({
        ...p,
        tasks: []
      }));

    }

  }, [user.user?.id]);


  // Register user

  const register = async (newUser) => {

    try {

      // Check whether email already exists

      let check = await fetch(
        `http://localhost:3000/users?email=${encodeURIComponent(newUser.email)}`
      );

      let existingUsers = await check.json();

      if (existingUsers.length > 0) {

        return {
          success: false,
          message: "Email is already registered"
        };

      }


      // Create new user

      let response = await fetch("http://localhost:3000/users", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          ...newUser,
          task: []
        })

      });

      if (!response.ok) {
        throw new Error("Registration failed");
      }

      let data = await response.json();


      setUser(p => ({
        ...p,
        users: [...p.users, data]
      }));


      return {
        success: true,
        message: "Account created successfully!"
      };

    }

    catch (error) {

      console.log(error);

      return {
        success: false,
        message: "Something went wrong. Please try again."
      };

    }

  };


  // Login user

  
const login = async (email, password) => {

  try {

    let response = await fetch("http://localhost:3000/users");

    let data = await response.json();

    let foundUser = data.find(item =>
      item.email?.toLowerCase().trim() === email.toLowerCase().trim() &&
      item.password === password
    );

    if (foundUser) {

      setUser(p => ({
        ...p,
        user: foundUser
      }));

      localStorage.setItem("user", JSON.stringify(foundUser));

      return {
        success: true
      };

    } else {

      return {
        success: false,
        message: "Invalid email or password"
      };

    }

  } catch (error) {

    console.log(error);

    return {
      success: false,
      message: "Unable to connect to the server"
    };

  }

};


  // Logout

  const logout = () => {

    setUser(p => ({
      ...p,
      user: null,
      tasks: []
    }));

    localStorage.removeItem("user");

  };


  // Add task

  const addTask = async (title) => {

    try {

      let newTask = {
        task: title,
        status: "pending"
      };


      // Create task in database

      let response = await fetch("http://localhost:3000/tasks", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(newTask)

      });

      if (!response.ok) {
        throw new Error("Task creation failed");
      }

      let data = await response.json();


      // Add task ID to logged-in user

      let updatedUser = {
        ...user.user,
        task: [...(user.user.task || []), data.id]
      };


      let userResponse = await fetch(
        `http://localhost:3000/users/${user.user.id}`,
        {

          method: "PATCH",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            task: updatedUser.task
          })

        }
      );

      if (!userResponse.ok) {
        throw new Error("User update failed");
      }

      let updatedData = await userResponse.json();


      // Update localStorage

      localStorage.setItem(
        "user",
        JSON.stringify(updatedData)
      );


      // Update Context API

      setUser(p => ({
        ...p,
        user: updatedData,
        tasks: [...p.tasks, data]
      }));

    }

    catch (error) {

      console.log(error);

    }

  };


  // Delete task

  const deleteTask = async (id) => {

    try {

      // Delete task from database

      let response = await fetch(
        `http://localhost:3000/tasks/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Task deletion failed");
      }


      // Remove task ID from user's task array

      let updatedTaskIds = user.user.task.filter(
        taskId => taskId !== id
      );


      let userResponse = await fetch(
        `http://localhost:3000/users/${user.user.id}`,
        {

          method: "PATCH",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            task: updatedTaskIds
          })

        }
      );

      if (!userResponse.ok) {
        throw new Error("User update failed");
      }

      let updatedData = await userResponse.json();


      // Update localStorage

      localStorage.setItem(
        "user",
        JSON.stringify(updatedData)
      );


      // Update Context API

      setUser(p => ({
        ...p,
        user: updatedData,
        tasks: p.tasks.filter(task => task.id !== id)
      }));

    }

    catch (error) {

      console.log(error);

    }

  };


  // Update task

  const updateTask = async (id, updatedTask) => {

    try {

      let response = await fetch(
        `http://localhost:3000/tasks/${id}`,
        {

          method: "PATCH",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(updatedTask)

        }
      );

      if (!response.ok) {
        throw new Error("Task update failed");
      }

      let data = await response.json();


      // Update Context API

      setUser(p => ({
        ...p,

        tasks: p.tasks.map(task =>
          task.id === id ? data : task
        )

      }));

    }

    catch (error) {

      console.log(error);

    }

  };


  let { Provider } = contextAPI;


  return (

    <Provider value={{

      ...user,

      register,
      login,
      logout,

      addTask,
      deleteTask,
      updateTask

    }}>

      {children}

    </Provider>

  );

};

export default AuthContext;
