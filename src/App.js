
import {Component} from 'react'
import UserCard from './UserCard'
import './App.css'

class App extends Component {
  state = {
    users: [],
    loading: true,
  }

  componentDidMount() {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        this.setState({users: data, loading: false})
      })
      .catch(err => {
        console.error('Error fetching users:', err)
        this.setState({loading: false})
      })
  }

  render() {
    const {users, loading} = this.state

    return (
      <div className="app">
        <h1 className="title">User Profiles</h1>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="user-list">
            {users.map(user => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </div>
    )
  }
}

export default App
