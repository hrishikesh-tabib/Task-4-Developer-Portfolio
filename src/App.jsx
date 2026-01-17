import { Box } from '@chakra-ui/react';
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';

function App() {
  return (
    <Box>
      <Navbar />
      <Box as="main">
        <About />
        <Skills />
        <Projects />
      </Box>
      <Box as="footer" py={6} textAlign="center" fontSize="sm" color="gray.500">
        © {new Date().getFullYear()} Hrishikesh's Portfolio. Built with React & Chakra UI.
      </Box>
    </Box>
  )
}

export default App