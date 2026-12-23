type NavbarProps = {
  title: string
  username:string
}

function Navbar({ title, username }: NavbarProps) {
  return (
    <nav>
      <h1>{title}</h1>
      <p>Welcome, {username}!</p>
      <a href="#home">Home |</a>
      <a href="#about">About |</a>
      <a href="#services">Services |</a>
      <a href="#contact">Contact</a>
    </nav>
  )
}

export default Navbar