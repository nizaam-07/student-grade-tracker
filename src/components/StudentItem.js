import React, { Component } from "react";

class StudentItem extends Component {
  render() {
    const { student } = this.props;

    const passed = student.grade >= 50;

    return (
      <div
        className={
          passed ? "passed" : "failed"
        }
      >
        <h3>{student.name}</h3>

        <p>Grade: {student.grade}</p>

        <p>
          Status:
          {passed ? " Passed" : " Failed"}
        </p>

        <input
          type="number"
          placeholder="Update Grade"
          onChange={(e) =>
            this.props.updateGrade(
              student.id,
              e.target.value
            )
          }
        />

        <button
          onClick={() =>
            this.props.deleteStudent(student.id)
          }
        >
          Remove
        </button>
      </div>
    );
  }
}

export default StudentItem;