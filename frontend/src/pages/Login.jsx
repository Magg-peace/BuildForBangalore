import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  VStack,
  HStack,
  Input,
  Button,
  Text,
  Heading,
  FormControl,
  FormLabel,
  Checkbox,
  Link,
  Alert,
  AlertIcon,
  Divider,
  Center,
  Spinner,
  useColorMode,
  Icon
} from '@chakra-ui/react';
import { ViewIcon, ViewOffIcon } from '@chakra-ui/icons';
import GoogleLoginButton from '../components/GoogleLoginButton';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/login`, {
        email,
        password
      });

      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        if (rememberMe) {
          localStorage.setItem('rememberMe', 'true');
        }
        
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    }
    setLoading(false);
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      setError('');
      
      if (!credentialResponse.credential) {
        setError('Google authentication failed. No token received.');
        setLoading(false);
        return;
      }

      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/google-login`, {
        token: credentialResponse.credential
      });

      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        navigate('/dashboard');
      } else {
        setError(response.data.message || 'Google login failed. Please try again.');
      }
    } catch (err) {
      console.error('Google login error:', err);
      
      if (err.response?.status === 401) {
        setError('Invalid credentials. Please login with email/password.');
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Google login failed. Check browser console for details.');
      }
    }
    setLoading(false);
  };

  return (
    <Box minH="100vh" bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)" display="flex" alignItems="center" justifyContent="center" py={12} px={4}>
      <Container maxW="sm">
        <Box bg="white" rounded="2xl" shadow="2xl" p={10} border="1px solid rgba(0,0,0,0.05)">
          {/* Logo */}
          <Center mb={8}>
            <Box
              w={16}
              h={16}
              rounded="xl"
              bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
              display="flex"
              alignItems="center"
              justifyContent="center"
              fontSize="2xl"
              fontWeight="bold"
              color="white"
              shadow="lg"
            >
              ⚕️
            </Box>
          </Center>

          <Heading as="h1" size="2xl" textAlign="center" mb={1} color="gray.800">
            MediNest
          </Heading>
          <Text textAlign="center" color="gray.600" mb={6}>
            Maternal & Child Health Care Platform
          </Text>

          {/* Error Alert */}
          {error && (
            <Alert status="error" rounded="lg" mb={6}>
              <AlertIcon />
              <VStack align="flex-start" w="100%">
                <Text>{error}</Text>
              </VStack>
            </Alert>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit}>
            <VStack spacing={5} mb={6}>
              <FormControl>
                <FormLabel fontWeight="600" color="gray.700">
                  Email Address
                </FormLabel>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  px={4}
                  py={3}
                  border="2px solid"
                  borderColor="gray.200"
                  borderRadius="lg"
                  focusBorderColor="purple.500"
                  fontSize="sm"
                  _placeholder={{ color: 'gray.400' }}
                />
              </FormControl>

              <FormControl>
                <FormLabel fontWeight="600" color="gray.700">
                  Password
                </FormLabel>
                <HStack spacing={0}>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    px={4}
                    py={3}
                    border="2px solid"
                    borderColor="gray.200"
                    borderRadius="lg"
                    focusBorderColor="purple.500"
                    fontSize="sm"
                    _placeholder={{ color: 'gray.400' }}
                  />
                  <Button
                    variant="ghost"
                    ml={2}
                    onClick={() => setShowPassword(!showPassword)}
                    color="gray.600"
                  >
                    {showPassword ? <ViewOffIcon /> : <ViewIcon />}
                  </Button>
                </HStack>
              </FormControl>

              <HStack w="100%" justify="space-between" fontSize="sm">
                <Checkbox
                  colorScheme="purple"
                  isChecked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                >
                  <Text color="gray.700">Remember me</Text>
                </Checkbox>
                <Link href="/forgot-password" color="purple.600" fontWeight="600" _hover={{ textDecoration: 'underline' }}>
                  Forgot password?
                </Link>
              </HStack>

              <Button
                type="submit"
                width="100%"
                bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                color="white"
                fontWeight="bold"
                py={3}
                fontSize="md"
                _hover={{ shadow: 'lg', transform: 'translateY(-2px)' }}
                _active={{ transform: 'translateY(0)' }}
                isLoading={loading}
                loadingText="Signing in..."
                transition="all 0.2s"
              >
                {loading ? <Spinner size="sm" /> : 'Sign In'}
              </Button>
            </VStack>
          </form>

          {/* Divider */}
          <HStack my={6}>
            <Divider />
            <Text color="gray.500" whiteSpace="nowrap" fontWeight="600">
              OR
            </Text>
            <Divider />
          </HStack>

          {/* Google Sign In */}
          <GoogleLoginButton
            onSuccess={handleGoogleSuccess}
            onError={() => setError('Google login failed. Please ensure localhost is added to Google Cloud Console.')} 
          />

          {/* Sign Up Link */}
          <HStack mt={6} justify="center" fontSize="sm" spacing={1}>
            <Text color="gray.700">Don't have an account?</Text>
            <Link 
              href="/signup" 
              color="purple.600" 
              fontWeight="600"
              _hover={{ textDecoration: 'underline' }}
            >
              Sign up here
            </Link>
          </HStack>

          {/* Footer */}
          <Text textAlign="center" color="gray.600" fontSize="xs" mt={6}>
            By signing in, you agree to our Terms & Privacy Policy
          </Text>
        </Box>
      </Container>
    </Box>
  );
}
