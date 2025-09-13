import React from 'react';
import { Box, SimpleGrid, Heading } from '@chakra-ui/react';
import { StatCard } from '../components/StatCard';
import { BetChart } from '../components/BetChart';

const DashboardPage: React.FC = () => {
  return (
    <Box p={6}>
      <Heading mb={6}>Дашборд</Heading>
      
      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6} mb={8}>
        <StatCard
          title="Общий баланс"
          value="125,000 ₽"
          change="+12.3%"
          colorScheme="green"
        />
        <StatCard
          title="Прибыль за месяц"
          value="15,430 ₽"
          change="+5.4%"
          colorScheme="blue"
        />
        <StatCard
          title="Активные ставки"
          value="8"
          colorScheme="purple"
        />
        <StatCard
          title="Винрейт"
          value="67%"
          change="+2.1%"
          colorScheme="orange"
        />
      </SimpleGrid>

      <Box bg="white" p={6} borderRadius="lg" shadow="sm">
        <Heading size="md" mb={4}>Динамика ставок</Heading>
        <BetChart />
      </Box>
    </Box>
  );
};

export default DashboardPage;