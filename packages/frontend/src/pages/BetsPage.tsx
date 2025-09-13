import React from 'react';
import {
  Box,
  Heading,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Button,
  HStack,
  useDisclosure,
} from '@chakra-ui/react';
import { AddIcon } from '@chakra-ui/icons';
import { NewBetModal } from '../components/NewBetModal';

const BetsPage: React.FC = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box p={6}>
      <HStack justify="space-between" mb={6}>
        <Heading>Ставки</Heading>
        <Button
          leftIcon={<AddIcon />}
          colorScheme="green"
          onClick={onOpen}
        >
          Новая ставка
        </Button>
      </HStack>

      <Box bg="white" borderRadius="lg" shadow="sm">
        <Table variant="simple">
          <Thead>
            <Tr>
              <Th>Дата</Th>
              <Th>Событие</Th>
              <Th>Тип ставки</Th>
              <Th isNumeric>Сумма</Th>
              <Th isNumeric>Коэффициент</Th>
              <Th>Статус</Th>
              <Th>Действия</Th>
            </Tr>
          </Thead>
          <Tbody>
            {/* Здесь будут данные о ставках */}
          </Tbody>
        </Table>
      </Box>

      <NewBetModal isOpen={isOpen} onClose={onClose} />
    </Box>
  );
};

export default BetsPage;