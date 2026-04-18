import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeService from '../services/EmployeeService';

const CreateEmployee = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [salary, setSalary] = useState('');
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            EmployeeService.getEmployeeById(id).then(res => {
                setFirstName(res.data.firstName);
                setLastName(res.data.lastName);
                setEmail(res.data.email);
                setSalary(res.data.salary);
            });
        }
    }, [id]);

    const saveOrUpdate = (e) => {
        e.preventDefault();
        const employee = { firstName, lastName, email, salary };
        if (id) EmployeeService.updateEmployee(id, employee).then(() => navigate('/'));
        else EmployeeService.createEmployee(employee).then(() => navigate('/'));
    };

    return (
        <div className="container mt-5">
            <div className="card col-md-6 offset-md-3 p-4 shadow">
                <h3 className="text-center">{id ? "Update Employee" : "Add Employee"}</h3>
                <form>
                    <input className="form-control mb-2" placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Salary" type="number" value={salary} onChange={e => setSalary(e.target.value)} />
                    <button className="btn btn-success mt-2" onClick={saveOrUpdate}>Save</button>
                    <button className="btn btn-secondary mt-2 ms-2" onClick={() => navigate('/')}>Cancel</button>
                </form>
            </div>
        </div>
    );
};
export default CreateEmployee;