
import React, { useState, useEffect } from 'react';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    FormControl,
    FormLabel,
    RadioGroup,
    FormControlLabel,
    Radio,
    Select,
    MenuItem
} from '@mui/material';

function UserTable() {


    const [users, setUsers] = useState([]);

    const [open, setOpen] = useState(false);

    const [editIndex, setEditIndex] = useState(null);

    const [editForm, setEditForm] = useState({
        fname: '',
        lname: '',
        password: '',
        gender: '',
        status: '',
        profile: ''
    });

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('users')) || [];
        setUsers(stored);
    }, []);

    const deleteUser = (index) => {
        const updatedUsers = users.filter((_, i) => i !== index);

        localStorage.setItem("users", JSON.stringify(updatedUsers));
        setUsers(updatedUsers);
    };

    const deleteAll = () => {
        localStorage.removeItem("users");
        setUsers([]);
    };

    const handleOpen = (index) => {
        setEditForm(users[index]);

        setEditIndex(index);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setEditIndex(null);
        setEditForm({
            fname: '',
            lname: '',
            password: '',
            gender: '',
            status: '',
            profile: ''
        });
    };

    const handleEditChange = (e) => {
        setEditForm({ ...editForm, [e.target.name]: e.target.value });
    };

    const handleEditSubmit = () => {
        const updatedUsers = [...users];
        updatedUsers[editIndex] = editForm;

        localStorage.setItem("users", JSON.stringify(updatedUsers));
        setUsers(updatedUsers);
        handleClose();
    };

    return (
        <div>

            <h2>User Table</h2>

            <Button variant="contained" color="error" onClick={deleteAll}>

                Delete All
            </Button>

            <table border="1" style={{ marginTop: '20px', width: '100%' }}>
                <thead>

                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Password</th>

                        <th>Gender</th>
                        <th>Status</th>
                        <th>Profile</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {users.map((user, index) => (

                        <tr key={index}>
                            <td>{user.fname}</td>

                            <td>{user.lname}</td>
                            <td>{user.password}</td>
                            <td>{user.gender}</td>

                            <td>{user.status}</td>
                            <td>{user.profile}</td>

                            <td>
                                <Button variant="outlined" onClick={() => handleOpen(index)}>
                                    Edit
                                </Button>
                                <Button variant="outlined" color="error" onClick={() => deleteUser(index)} style={{ marginLeft: '10px' }}>
                                    Delete
                                </Button>

                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>


            <Dialog open={open} onClose={handleClose}>

                <DialogTitle>Edit User</DialogTitle>

                <DialogContent>

                    <TextField
                        margin="dense"
                        label="First Name"
                        name="fname"
                        value={editForm.fname}
                        onChange={handleEditChange}
                        fullWidth
                    />
                    <TextField
                        margin="dense"
                        label="Last Name"
                        name="lname"
                        value={editForm.lname}
                        onChange={handleEditChange}
                        fullWidth
                    />
                    <TextField
                        margin="dense"
                        label="Password"
                        name="password"
                        type="password"
                        value={editForm.password}
                        onChange={handleEditChange}
                        fullWidth
                    />

                    <FormControl margin="dense">
                        <FormLabel>Gender</FormLabel>
                        <RadioGroup
                            row
                            name="gender"
                            value={editForm.gender}
                            onChange={handleEditChange}
                        >

                            <FormControlLabel value="male" control={<Radio />} label="Male" />

                            <FormControlLabel value="female" control={<Radio />} label="Female" />
                            <FormControlLabel value="others" control={<Radio />} label="Others" />
                        </RadioGroup>
                    </FormControl>

                    < FormControl fullWidth margin="dense">
                        <FormLabel>Status</FormLabel>
                        <Select
                            name="status"
                            value={editForm.status}
                            onChange={handleEditChange}
                        >
                            <MenuItem value="Student">Student</MenuItem>
                            <MenuItem value="Working">Working</MenuItem>
                            <MenuItem value="Unemployed">Unemployed</MenuItem>
                        </Select>
                    </FormControl>

                    <TextField
                        margin="dense"
                        label="Profile Image Name"
                        name="profile"
                        value={editForm.profile}
                        onChange={handleEditChange}
                        fullWidth
                    />
                </DialogContent>

                <DialogActions>
                    <Button onClick={handleClose}> Cancel</Button>
                    <Button onClick={handleEditSubmit} variant="contained">  Save</Button>
                </DialogActions>

            </Dialog>
        </div>
    );
}

export default UserTable;


