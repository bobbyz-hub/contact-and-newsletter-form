import { Routes, Route, Link } from 'react-router-dom';
import { Box, Button, HStack } from '@chakra-ui/react';
import ContactForm from './ContactForm';
import Newsletter from './Newsletter';

export default function App() {
  return (
    <Box>
      <HStack spacing={4} p={4} bg="gray.100" align="center">
        <Button as={Link} to="/contactform" colorScheme="blue">
          Contact Us
        </Button>
        <Button as={Link} to="/newsletter" colorScheme="purple">
          Newsletter
        </Button>
      </HStack>

      <Routes>
        <Route path="/contactform" element={<ContactForm />} />
        <Route path="/newsletter" element={<Newsletter />} />
      </Routes>
    </Box>
  );
}

