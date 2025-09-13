import React from 'react';
import {
  Box,
  Heading,
  SimpleGrid,
  Button,
  useDisclosure,
} from '@chakra-ui/react';
import { AddIcon } from '@chakra-ui/icons';
import { TournamentCard } from '../components/TournamentCard';
import { NewTournamentModal } from '../components/NewTournamentModal';

const TournamentsPage: React.FC = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box p={6}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={6}>
        <Heading>Турниры</Heading>
        <Button
          leftIcon={<AddIcon />}
          colorScheme="green"
          onClick={onOpen}
        >
          Новый турнир
        </Button>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
        {/* Здесь будут карточки турниров */}
      </SimpleGrid>

      <NewTournamentModal isOpen={isOpen} onClose={onClose} />
    </Box>
  );
};

export default TournamentsPage;