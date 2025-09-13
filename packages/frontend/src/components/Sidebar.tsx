import React from 'react';
import {
  Box,
  VStack,
  Icon,
  Link,
  Text,
  Flex,
} from '@chakra-ui/react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { 
  FiHome,
  FiDollarSign,
  FiAward,
} from 'react-icons/fi';

const MenuItem = ({ icon, children, to }: { icon: any; children: React.ReactNode; to: string }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      as={RouterLink}
      to={to}
      w="full"
      _hover={{ textDecoration: 'none' }}
    >
      <Flex
        align="center"
        p={3}
        borderRadius="lg"
        bg={isActive ? 'green.500' : 'transparent'}
        color={isActive ? 'white' : 'gray.600'}
        _hover={{
          bg: isActive ? 'green.600' : 'gray.100',
        }}
      >
        <Icon as={icon} boxSize={5} mr={3} />
        <Text fontWeight="medium">{children}</Text>
      </Flex>
    </Link>
  );
};

const Sidebar: React.FC = () => {
  return (
    <Box
      w="64"
      bg="white"
      borderRight="1px"
      borderColor="gray.200"
      py={6}
      px={4}
    >
      <VStack spacing={2} align="stretch">
        <MenuItem icon={FiHome} to="/">
          Дашборд
        </MenuItem>
        <MenuItem icon={FiDollarSign} to="/bets">
          Ставки
        </MenuItem>
        <MenuItem icon={FiAward} to="/tournaments">
          Турниры
        </MenuItem>
      </VStack>
    </Box>
  );
};

export default Sidebar;