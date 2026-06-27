import React, { Component } from "react";
import "./App.css";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

class App extends Component {
  constructor() {
    super();

    this.state = {
      students: [],
      showPassedOnly: false
    };
  }

  // Load sample data when component mounts
  componentDidMount() {
    console.log("Component Mounted");

    const sampleStudents = [
      { id: 1, name: "Nizaam", grade: 85 },
      { id: 2, name: "Sara", grade: 45 },
      { id: 3, name: "Baji", grade: 70 }
    ];

    this.setState({ students: sampleStudents });
  }

  // Runs whenever state changes
  componentDidUpdate(prevProps, prevState) {
    if (prevState.students.length !== this.state.students.length) {
      console.log("Student list updated");
    }
  }

  // Cleanup before component is removed
  componentWillUnmount() {
    console.log("Component Unmounted");
  }

  // Add new student
  addStudent = (student) => {
    this.setState({
      students: [...this.state.students, student]
    });
  };

  // Delete student
  deleteStudent = (id) => {
    this.setState({
      students: this.state.students.filter(
        (student) => student.id !== id
      )
    });
  };

  // Update grade with validation
  updateGrade = (id, newGrade) => {
    if (newGrade < 0 || newGrade > 100) {
      alert("Grade must be between 0 and 100");
      return;
    }

    const updatedStudents = this.state.students.map((student) => {
      if (student.id === id) {
        return {
          ...student,
          grade: Number(newGrade)
        };
      }
      return student;
    });

    this.setState({
      students: updatedStudents
    });
  };

  // Filter passed students
  toggleFilter = () => {
    this.setState({
      showPassedOnly: !this.state.showPassedOnly
    });
  };

  render() {
    let students = [...this.state.students];

    // Sort students by grade (highest first)
    students.sort((a, b) => b.grade - a.grade);

    // Show only passed students if filter is enabled
    if (this.state.showPassedOnly) {
      students = students.filter(
        (student) => student.grade >= 50
      );
    }

    return (
      <div className="container">
        <h1>Student Grade Tracker</h1>

        <StudentForm addStudent={this.addStudent} />

        <button onClick={this.toggleFilter}>
          {this.state.showPassedOnly
            ? "Show All Students"
            : "Show Passed Students"}
        </button>

        <StudentList
          students={students}
          deleteStudent={this.deleteStudent}
          updateGrade={this.updateGrade}
        />
      </div>
    );
  }
}

export default App;