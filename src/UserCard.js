import {Component} from 'react'

class UserCard extends Component {
  render() {
    const {user} = this.props
    const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`

    return (
      <div className="user-card">
        <img src={avatarUrl} alt={user.name} className="avatar" />
        <h2 className="name">{user.name}</h2>
        <p className="email">📧 {user.email}</p>
        <p className="phone">📞 {user.phone}</p>
        <p className="address">
          📍 {user.address.street}, {user.address.suite}, {user.address.city},{' '}
          {user.address.zipcode}
        </p>
        <p className="company">🏢 {user.company.name}</p>
      </div>
    )
  }
}

export default UserCard
