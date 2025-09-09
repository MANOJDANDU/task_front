import React, { useState, useEffect } from "react";
import "./Home.css";
import API from "../../api/apiconfig";

const Home = () => {
    const [loading, setLoading] = useState(false);
    const [tasks, setTasks] = useState([]);
    const [error, setError] = useState(false);

    const [filters, setFilters] = useState({
        Task_ID: "",
        Task_Name: "",
        Project_ID: "",
        Task_Owned_EmployeeId: "",
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFilters((prev) => ({ ...prev, [name]: value }));
    };

    const fetchTasks = async (params) => {
        setLoading(true);
        setError(false);
        try {
            const response = await API.getTaskList(params);
            setTasks(response.data?.data?.Task_listResult || []);
        } catch (err) {
            setError(true);
            setTasks([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const params = {};
        Object.keys(filters).forEach((key) => {
            if (filters[key].trim() !== "") {
                params[key] = filters[key].trim();
            }
        });
        fetchTasks(params);
    };

    useEffect(() => {
        fetchTasks({
            Task_ID: "",
            Task_Name: "",
            Project_ID: "",
            Task_Owned_EmployeeId: "",
        });
    }, []);

    return (
        <>
        <div className="task-container">
            <form className="filter-form" onSubmit={handleSearch}>
                <input
                type="text"
                placeholder="Task ID"
                name="Task_ID"
                value={filters.Task_ID}
                onChange={handleInputChange}
                />
                <input
                type="text"
                placeholder="Task Name"
                name="Task_Name"
                value={filters.Task_Name}
                onChange={handleInputChange}
                />
                <input
                type="text"
                placeholder="Project ID"
                name="Project_ID"
                value={filters.Project_ID}
                onChange={handleInputChange}
                />
                <input
                type="text"
                placeholder="Assigned Employee ID"
                name="Task_Owned_EmployeeId"
                value={filters.Task_Owned_EmployeeId}
                onChange={handleInputChange}
                />
                <button type="submit">Search</button>
            </form>
        </div>
        <div className="task-container">
            {loading ? (
                <div className="loading-wrapper">
                    <div className="loading-bar"></div>
                    <p className="loading-text">Please wait, fetching tasks...</p>
                </div>
            
            ) : error ? (
                <p className="no-task">
                    Oops! Failed to fetch tasks. Please try again later.
                </p>
            ) : tasks.length === 0 ? (
                <p className="no-task">No tasks available at the moment.</p>
            ) : (
                tasks.map((task) => (
                <div className="task-card" key={task.Task_ID}>
                    <h2 className="task-title">{task.Task_Name}</h2>
                    <p className="task-desc">{task.Description}</p>
                    <div className="task-details">
                        <p><span>Task Id:</span> {task.Task_ID} </p>
                        <p><span>Task Name:</span> {task.Task_Name} </p>
                        <p><span>Project Id:</span> {task.Project_ID} </p>
                        <p><span>Project Name:</span> {task.Project_Name} </p>
                        <p><span>Status:</span> {task.Status} </p>
                        <p><span>Priority:</span> {task.Priorty} </p>
                        <p><span>Created By:</span> {task.Created_EmployeeName} </p>
                        <p><span>Assigned:</span> {task.Task_Owned_EmployeeName} </p>
                        <p><span>Assigned Id:</span> {task.Task_Owned_EmployeeId} </p>
                        <p><span>Start Date:</span> {task.Actual_Start_DateTime} </p>
                        <p><span>Close Date:</span> {task.Actual_Close_Datetime} </p>
                    </div>
                </div>
                ))
            )}
        </div>
        </>
    );
};

export default Home;
