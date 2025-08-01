/*import {
    Box,
    Heading,
    FormControl,
    FormLabel,
    Input,
    Textarea,
    Button,
    FormErrorMessage,
    VStack,
    HStack,
    useToast,
  } from '@chakra-ui/react';
  import { useForm } from 'react-hook-form';
  import { Mail, User, MessageCircle } from 'lucide-react';
  import { motion } from 'framer-motion';
  
  const MotionBox = motion(Box);
  
  export default function ContactForm() {
    const {
      register,
      handleSubmit,
      formState: { errors },
      reset
    } = useForm();
  
    const toast = useToast();
  
    const onSubmit = (data) => {
      toast({
        title: 'Message Sent!',
        description: `Thanks, ${data.name}. We'll reply to ${data.email}.`,
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
  
      reset();
    };
  
    return (
      <Box
        minH="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
        bg="grey.50"
        px={4}
      >
        <MotionBox
          p={8}
          maxW="600px"
          w="100%"
          bg="white"
          boxShadow="2xl"
          borderRadius="xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Heading mb={8} textAlign="center">
            Contact Us
          </Heading>
  
          <form onSubmit={handleSubmit(onSubmit)}>
            <VStack spacing={5}>
            
              <FormControl isInvalid={errors.name}>
                <FormLabel>
                  <HStack>
                    <User size={18} />
                    <Box>Name</Box>
                  </HStack>
                </FormLabel>
                <Input
                  placeholder="Your Name"
                  {...register('name', { required: 'Name is required*' })}
                />
                <FormErrorMessage>{errors.name?.message}</FormErrorMessage>
              </FormControl>
  
              
              <FormControl isInvalid={errors.email}>
                <FormLabel>
                  <HStack>
                    <Mail size={18} />
                    <Box>Email</Box>
                  </HStack>
                </FormLabel>
                <Input
                  placeholder="your@email.com"
                  {...register('email', {
                    required: 'Email is required*',
                    pattern: {
                      value: /\S+@\S+\.\S+/,
                      message: 'Invalid email address',
                    },
                  })}
                />
                <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
              </FormControl>
  
              
              <FormControl isInvalid={errors.message}>
                <FormLabel>
                  <HStack>
                    <MessageCircle size={18} />
                    <Box>Message</Box>
                  </HStack>
                </FormLabel>
                <Textarea
                  placeholder="Your message"
                  {...register('message', { required: 'Message is required*' })}
                />
                <FormErrorMessage>{errors.message?.message}</FormErrorMessage>
              </FormControl>
  
              <Button 
               type="submit"
               w="full"
               color="white"
               bg="teal.500"
               _hover={{
                 bg: "teal.600",
                 transform: "scale(1.03)",
                 boxShadow: "lg",
               }}
               size="lg"
               borderRadius="xl"
              >
                Send
              </Button>
            </VStack>
          </form>
        </MotionBox>
      </Box>
    );
  }*/
  
  
  import {
    Box,
    Heading,
    FormControl,
    FormLabel,
    Input,
    Textarea,
    HStack,
    Button,
    FormErrorMessage,
    useToast,
  } from '@chakra-ui/react';
  import { useForm } from 'react-hook-form';
  import { Mail, User, MessageCircle } from 'lucide-react';
  import { motion } from 'framer-motion';
  
  export default function ContactForm() {
    const {
      register,
      handleSubmit,
      formState: { errors },
      reset,
    } = useForm();
  
    const toast = useToast();
  
    const onSubmit = (data) => {
      // Save to localStorage (multiple entries)
      const existingMessages =
        JSON.parse(localStorage.getItem('contactMessages')) || [];
  
      const updatedMessages = [...existingMessages, data];
      localStorage.setItem('contactMessages', JSON.stringify(updatedMessages));
  
      // Show toast
      toast({
        title: 'Message Sent!',
        description: `Thanks, ${data.name}. We'll reply to ${data.email}.`,
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
  
      reset(); // clear the form
    };
  
    return (
      <Box
        as={motion.div}
        minH="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
        bgGradient="linear(to-br, teal.100, blue.200)"
        p={4}
      >
        <Box
          p={6}
          maxW="600px"
          w="100%"
          bg="white"
          boxShadow="lg"
          borderRadius="xl"
          as={motion.div}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Heading mb={4} textAlign="center">
            Contact Us
          </Heading>
  
          <form onSubmit={handleSubmit(onSubmit)}>
            <FormControl mb={4} isInvalid={errors.name}>
              <FormLabel>
                <HStack>
                    <User size={18} />
                    <Box>Name</Box>
                  </HStack>
              </FormLabel>
              <Input
                placeholder="Your Name"
                {...register('name', { required: 'Name is required' })}
              />
              <FormErrorMessage>{errors.name?.message}</FormErrorMessage>
            </FormControl>
  
            <FormControl mb={4} isInvalid={errors.email}>
              <FormLabel>
                  <HStack>
                    <Mail size={18} />
                    <Box>Email</Box>
                  </HStack>
              </FormLabel>
              <Input
                placeholder="your@email.com"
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
  
            <FormControl mb={4} isInvalid={errors.message}>
              <FormLabel>
                  <HStack>
                    <MessageCircle size={18} />
                    <Box>Message</Box>
                  </HStack>
              </FormLabel>
              <Textarea
                placeholder="Your message"
                {...register('message', { required: 'Message is required' })}
              />
              <FormErrorMessage>{errors.message?.message}</FormErrorMessage>
            </FormControl>
  
            <Button colorScheme="teal" w="full" type="submit">
              Send
            </Button>
          </form>
        </Box>
      </Box>
    );
  }
    