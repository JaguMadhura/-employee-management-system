import React, { useState, useEffect } from 'react';
import EmployeeService from '../services/EmployeeService';
import { useNavigate } from 'react-router-dom';

const ListEmployee = () => {
    const [employees, setEmployees] = useState([]);
    const navigate = useNavigate();
    
    // Get session data from local storage
    const role = localStorage.getItem("role");
    const username = localStorage.getItem("username");
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    useEffect(() => {
        // Redirect to login if not logged in
        if (!isLoggedIn) {
            navigate("/login");
        } else {
            loadEmployees();
        }
    }, [isLoggedIn, navigate]);

    const loadEmployees = () => {
        EmployeeService.getEmployees().then((res) => {
            setEmployees(res.data);
        });
    };

    const deleteEmployee = (id) => {
        if (window.confirm("Are you sure you want to remove this employee?")) {
            EmployeeService.deleteEmployee(id).then(() => {
                loadEmployees();
            });
        }
    };

    const logout = () => {
        localStorage.clear();
        navigate("/login");
    };

    // Advanced logic: Calculate total monthly salary payout
    const totalPayroll = employees.reduce((sum, emp) => sum + (emp.salary || 0), 0);

    return (
        <div className="container py-5">
            {/* --- DASHBOARD TOP BAR --- */}
            <div className="glass-card p-4 mb-5 d-flex flex-column flex-md-row justify-content-between align-items-center border-0 shadow-sm">
                <div>
                    <h2 className="fw-bold m-0 text-dark">Staff Directory</h2>
                    <p className="text-muted mb-0">
                        Hello, <span className="text-primary fw-bold">@{username}</span>. You have <strong>{role}</strong> level access.
                    </p>
                </div>
                <div className="mt-3 mt-md-0">
                    <button className="btn btn-white border-2 border-danger text-danger fw-bold px-4 rounded-pill" onClick={logout}>
                        <i className="bi bi-power me-2"></i> Logout
                    </button>
                </div>
            </div>

            {/* --- STAT TILES --- */}
            <div className="row g-4 mb-5">
                <div className="col-md-4">
                    <div className="glass-card p-4 h-100 border-0">
                        <div className="d-flex align-items-center">
                            <div className="bg-primary bg-opacity-10 p-3 rounded-4 me-3 text-primary">
                                <i className="bi bi-people-fill fs-2"></i>
                            </div>
                            <div>
                                <h6 className="text-muted mb-1">Total Employees</h6>
                                <h2 className="fw-bold mb-0">{employees.length}</h2>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="glass-card p-4 h-100 border-0">
                        <div className="d-flex align-items-center">
                            <div className="bg-success bg-opacity-10 p-3 rounded-4 me-3 text-success">
                                <i className="bi bi-wallet2 fs-2"></i>
                            </div>
                            <div>
                                <h6 className="text-muted mb-1">Monthly Payroll</h6>
                                <h2 className="fw-bold mb-0">${totalPayroll.toLocaleString()}</h2>
                            </div>
                        </div>
                    </div>
                </div>

                {role === 'ADMIN' && (
                    <div className="col-md-4 d-flex align-items-center justify-content-end">
                        <button className="btn btn-primary py-3 px-5 shadow-lg w-100 rounded-4 fw-bold" onClick={() => navigate('/add-employee')}>
                            <i className="bi bi-plus-circle-fill me-2"></i> Add Employee
                        </button>
                    </div>
                )}
            </div>

            {/* --- EMPLOYEE LIST TABLE --- */}
            <div className="glass-card border-0 shadow-sm overflow-hidden mb-5">
                <div className="p-4 bg-white bg-opacity-50 border-bottom d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold mb-0 text-dark">Employee Database</h5>
                    <span className="badge bg-primary rounded-pill">Active Records</span>
                </div>
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="bg-light">
                            <tr className="text-muted small text-uppercase">
                                <th className="ps-4 py-3">Employee</th>
                                <th className="py-3">Email Address</th>
                                <th className="py-3">Current Salary</th>
                                <th className="pe-4 py-3 text-end">Action</th>
                            </tr>
                        </thead>
                        <tbody className="border-0">
                            {employees.map(employee => (
                                <tr key={employee.id} className="border-bottom border-light">
                                    <td className="ps-4">
                                        <div className="d-flex align-items-center py-2">
                                            <div className="avatar-circle me-3 rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{width: '42px', height: '42px'}}>
                                                {employee.firstName.charAt(0)}{employee.lastName.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="fw-bold text-dark">{employee.firstName} {employee.lastName}</div>
                                                <div className="text-muted x-small">ID: #{employee.id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="text-muted">{employee.email}</td>
                                    <td>
                                        <div className="fw-bold text-dark">${employee.salary?.toLocaleString()}</div>
                                    </td>
                                    <td className="pe-4 text-end">
                                        {role === 'ADMIN' ? (
                                            <div className="btn-group rounded-3 overflow-hidden shadow-sm border">
                                                <button className="btn btn-white px-3" title="Edit" onClick={() => navigate(`/edit-employee/${employee.id}`)}>
                                                    <i className="bi bi-pencil-square text-primary"></i>
                                                </button>
                                                <button className="btn btn-white px-3" title="Delete" onClick={() => deleteEmployee(employee.id)}>
                                                    <i className="bi bi-trash3-fill text-danger"></i>
                                                </button>
                                            </div>
                                        ) : (
                                            <span className="badge bg-light text-muted border py-2 px-3">
                                                <i className="bi bi-lock-fill me-1"></i> Read-Only
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {employees.length === 0 && (
                        <div className="p-5 text-center text-muted">
                            <i className="bi bi-folder2-open fs-1 opacity-25"></i>
                            <p className="mt-3">No employee records found in database.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ListEmployee;