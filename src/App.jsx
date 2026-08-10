
import { useEffect, useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  Pencil,
  Trash2,
  RotateCcw,
  Save,
  X,
  User,
  Building2,
  BriefcaseBusiness,
  Hash,
} from "lucide-react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("employeeData");
    return savedEmployees ? JSON.parse(savedEmployees) : [];
  });

  const [formData, setFormData] = useState({
    employeeId: "",
    name: "",
    department: "",
    designation: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    localStorage.setItem("employeeData", JSON.stringify(employees));
  }, [employees]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      employeeId: "",
      name: "",
      department: "",
      designation: "",
    });
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const employeeId = formData.employeeId.trim();
    const name = formData.name.trim();
    const department = formData.department.trim();
    const designation = formData.designation.trim();

    if (!employeeId || !name || !department || !designation) {
      alert("Please fill in all fields.");
      return;
    }

    if (editingId === null) {
      const duplicate = employees.some(
        (employee) =>
          employee.employeeId.toLowerCase() === employeeId.toLowerCase()
      );

      if (duplicate) {
        alert("Employee ID already exists.");
        return;
      }

      const newEmployee = {
        employeeId,
        name,
        department,
        designation,
      };

      setEmployees([...employees, newEmployee]);
      alert("Employee added successfully.");
    } else {
      setEmployees(
        employees.map((employee) =>
          employee.employeeId === editingId
            ? {
                employeeId: editingId,
                name,
                department,
                designation,
              }
            : employee
        )
      );

      alert("Employee updated successfully.");
    }

    resetForm();
  };

  const editEmployee = (employee) => {
    setFormData({
      employeeId: employee.employeeId,
      name: employee.name,
      department: employee.department,
      designation: employee.designation,
    });

    setEditingId(employee.employeeId);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteEmployee = (employeeId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmed) {
      setEmployees(
        employees.filter(
          (employee) => employee.employeeId !== employeeId
        )
      );
    }
  };

  const filteredEmployees = employees.filter((employee) => {
    const text = searchText.toLowerCase().trim();

    return (
      employee.employeeId.toLowerCase().includes(text) ||
      employee.name.toLowerCase().includes(text) ||
      employee.department.toLowerCase().includes(text) ||
      employee.designation.toLowerCase().includes(text)
    );
  });

  return (
    <div className="app">

      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <Users size={24} />
          </div>

          <div>
            <h1>Staff Records</h1>
            <p>Employee Management System</p>
          </div>
        </div>

        <div className="total-box">
          <Users size={17} />
          <span>{employees.length} Employees</span>
        </div>
      </header>

      <main className="main-content">

        <section className="content-grid">

          <div className="form-panel">

            <div className="panel-title">
              <div className="title-icon">
                {editingId !== null ? (
                  <Pencil size={19} />
                ) : (
                  <UserPlus size={19} />
                )}
              </div>

              <div>
                <h2>
                  {editingId !== null
                    ? "Update Employee"
                    : "New Employee"}
                </h2>

                <p>
                  {editingId !== null
                    ? "Modify the employee details"
                    : "Add a new employee record"}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="input-group">
                <label>
                  <Hash size={15} />
                  Employee ID
                </label>

                <input
                  type="text"
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleChange}
                  placeholder="e.g. EMP001"
                  disabled={editingId !== null}
                />
              </div>

              <div className="input-group">
                <label>
                  <User size={15} />
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                />
              </div>

              <div className="input-group">
                <label>
                  <Building2 size={15} />
                  Department
                </label>

                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="e.g. Information Technology"
                />
              </div>

              <div className="input-group">
                <label>
                  <BriefcaseBusiness size={15} />
                  Designation
                </label>

                <input
                  type="text"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  placeholder="e.g. Software Developer"
                />
              </div>

              <div className="button-row">

                <button className="save-button" type="submit">
                  {editingId !== null ? (
                    <>
                      <Save size={16} />
                      Save Changes
                    </>
                  ) : (
                    <>
                      <UserPlus size={16} />
                      Add Employee
                    </>
                  )}
                </button>

                <button
                  className="reset-button"
                  type="button"
                  onClick={resetForm}
                >
                  <RotateCcw size={16} />
                  Reset
                </button>

              </div>

            </form>
          </div>

          <div className="list-panel">

            <div className="list-header">

              <div>
                <h2>Employees</h2>
                <p>{filteredEmployees.length} records displayed</p>
              </div>

              <div className="list-icon">
                <Users size={20} />
              </div>

            </div>

            <div className="search-wrapper">

              <Search size={18} />

              <input
                type="text"
                placeholder="Search employees..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />

              {searchText && (
                <button
                  className="clear-search"
                  onClick={() => setSearchText("")}
                  type="button"
                >
                  <X size={16} />
                </button>
              )}

            </div>

            {filteredEmployees.length === 0 ? (

              <div className="empty-box">

                <Users size={38} />

                <h3>No employees found</h3>

                <p>
                  {employees.length === 0
                    ? "Add your first employee using the form."
                    : "Try a different search term."}
                </p>

              </div>

            ) : (

              <div className="table-wrapper">

                <table>

                  <thead>
                    <tr>
                      <th>Employee ID</th>
                      <th>Name</th>
                      <th>Department</th>
                      <th>Designation</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredEmployees.map((employee) => (

                      <tr key={employee.employeeId}>

                        <td>
                          <span className="employee-id">
                            {employee.employeeId}
                          </span>
                        </td>

                        <td>
                          <div className="employee-name">

                            <div className="small-avatar">
                              {employee.name
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            {employee.name}

                          </div>
                        </td>

                        <td>
                          <span className="department">
                            {employee.department}
                          </span>
                        </td>

                        <td>
                          {employee.designation}
                        </td>

                        <td>

                          <div className="actions">

                            <button
                              className="edit-button"
                              onClick={() =>
                                editEmployee(employee)
                              }
                              title="Edit"
                              type="button"
                            >
                              <Pencil size={15} />
                            </button>

                            <button
                              className="delete-button"
                              onClick={() =>
                                deleteEmployee(
                                  employee.employeeId
                                )
                              }
                              title="Delete"
                              type="button"
                            >
                              <Trash2 size={15} />
                            </button>

                          </div>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </section>

        <footer>
          Employee Management new
        </footer>

      </main>
    </div>
  );
}

export default App;