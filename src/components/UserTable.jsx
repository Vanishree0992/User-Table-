import React from 'react'


const users = [
  { id: 'u1', name: 'Alice Johnson', age: 28 },
  { id: 'u2', name: 'Bob Smith', age: 34 },
  { id: 'u3', name: 'Carlos Ruiz', age: 22 },
  { id: 'u4', name: 'Dana Lee', age: 45 },
]

export default function UserTable() {
  return (
    <section className="user-table-wrap" aria-label="User table section">
      <table className="user-table" role="table" aria-label="Users">
        <caption className="sr-only">Users and ages</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Age</th>
          </tr>
        </thead>

        <tbody>
          {users.map(user => (
            <React.Fragment key={user.id}>
              <tr>
                <td>{user.name}</td>
                <td>{user.age}</td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </section>
  )
}
