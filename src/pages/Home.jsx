import { getUserFromToken } from "../utils/auth"

function Home() {
  const user = getUserFromToken()

  return (
    <div>
      <h1>Welcome 🎉</h1>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  )
}

export default Home