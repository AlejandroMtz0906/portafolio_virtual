import { Contact } from "./components/Contact.tsx"
import { Education } from "./components/Education.tsx"
import { Experience } from "./components/Experience.tsx"
import { Header } from "./components/Header.tsx"
import { Profile } from "./components/Profile.tsx"
import { Skills } from "./components/Skills.tsx"

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Profile />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
    </>
  )
}
