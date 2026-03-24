function UserInfo(props) {
  return (
    <div>
      <h2>User Info</h2>
      <p>Name: {props.name}</p>
      <p>Role: {props.role}</p>
      <p>Experience: {props.exp} years</p>
      <p>Technology: {props.technology}</p>
    </div>
  );
}

export default UserInfo;