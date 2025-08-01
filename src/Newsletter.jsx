import {
    Box,
    Heading,
    Input,
    Button,
    FormControl,
    FormLabel,
    FormErrorMessage,
    useToast,
    Text,
  } from '@chakra-ui/react';
  import { useForm } from 'react-hook-form';
  import { motion } from 'framer-motion';
  import { FiMail } from 'react-icons/fi';
  
 const MotionBox = motion(Box);
 const MotionButton = motion(Button);
  export default function Newsletter() {
    const {
      register,
      handleSubmit,
      formState: { errors },
      reset,
    } = useForm();
  
    const toast = useToast();
  
    const onSubmit = async (data) => {
      try {
        // Simulate API call with success
        await new Promise((resolve) => setTimeout(resolve, 500)); // fake delay
  
        // Save email to localStorage (array of emails)
        const existingEmails =
          JSON.parse(localStorage.getItem('subscribedEmails')) || [];
        const updatedEmails = [...existingEmails, data.email];
        localStorage.setItem('subscribedEmails', JSON.stringify(updatedEmails));
  
        toast({
          title: 'Subscribed!',
          description: `Thanks for subscribing, ${data.email}`,
          status: 'success',
          duration: 3000,
          isClosable: true,
        });
  
        reset();
      } catch (error) {
        toast({
          title: 'Subscription failed',
          description: 'Something went wrong.',
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
      }
    };
  
    return (
      <Box
        as={motion.div}
        minH="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
        bgGradient="linear(to-br, blue.200, purple.300)"
        p={4}
      >
        <Box
          p={6}
          maxW="500px"
          w="100%"
          bg="white"
          boxShadow="lg"
          borderRadius="xl"
          as={motion.div}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box textAlign="center" mb={4}>
            <FiMail size="40px" color="#319795" />
          </Box>
          <Heading as="h2" size="xl" textAlign="center" mb={2}>
            Subscribe to Our Newsletter
          </Heading>
          <Text textAlign="center" mb={6} color="gray.600">
          Get the latest updates and offers.
        </Text>
        
          <form onSubmit={handleSubmit(onSubmit)}>
            <FormControl mb={4} isInvalid={errors.email}>
              <FormLabel>Email address</FormLabel>
              <Input
                type="email"
                placeholder="you@example.com"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: 'Invalid email address',
                  },
                })}
              />
              <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
            </FormControl>
            <Button colorScheme="purple" w="full" type="submit">
              Subscribe
            </Button>
          </form>
        </Box>
      </Box>
    );
  }
  
  
  