import React, { Component } from "react";

class StudentForm extends Component {
  constructor() {
    super();

    this.state = {
      name: "",
      grade: ""
    };
  }

  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();

    if (
      this.state.name.trim() === "" ||
      this.state.grade === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const grade = Number(this.state.grade);

    if (grade < 0 || grade > 100) {
      alert("Grade must be between 0 and 100");
      return;
    }

    const student = {
      id: Date.now(),
      name: this.state.name,
      grade: grade
    };

    this.props.addStudent(student);

    this.setState({
      name: "",
      grade: ""
    });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={this.state.name}
          onChange={this.handleChange}
        />

        <input
          type="number"
          name="grade"
          placeholder="Grade"
          value={this.state.grade}
          onChange={this.handleChange}
        />

        <button type="submit">
          Add Student
        </button>
      </form>
    );
  }
}

export default StudentForm;