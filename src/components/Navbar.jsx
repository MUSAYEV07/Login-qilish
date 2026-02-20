import React from "react"

function Navbar() {
  const logout = () => {
    localStorage.removeItem("token")
    window.location.href = "/login"
  }

  return (
    <nav>
      <button onClick={logout}>Chiqish</button>
    </nav>
  )
}

export default Navbar