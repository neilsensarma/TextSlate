export default function Page()
{
  return (<div style={{textAlign: "center"}}>
    <h1>Hello, From TextSlate!</h1>
    <h3>Login Form</h3>
    <form>
      <div>
      <p>Username:</p>
      <input type="text" required></input>
      </div>
      <div>
        <p>Password:</p>
        <input type="text" required></input>
      </div>
      <div style={{padding: "10px"}}>
        <button>Login</button>
      </div>
    </form>
  </div>
  )
}