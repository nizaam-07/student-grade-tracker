import React, { Component } from "react";
import StudentItem from "./StudentItem";

class StudentList extends Component {
  render() {
    return (
      <div>
        {this.props.students.map((student) => (
          <StudentItem
            key={student.id}
            student={student}
            deleteStudent={this.props.deleteStudent}
            updateGrade={this.props.updateGrade}
          />
        ))}
      </div>
    );
  }
}

export default StudentList;