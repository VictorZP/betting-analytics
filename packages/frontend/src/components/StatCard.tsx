import React from 'react';
import { Box, Text, Stat, StatLabel, StatNumber, StatHelpText, StatArrow } from '@chakra-ui/react';

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  colorScheme?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  colorScheme = 'gray'
}) => {
  const isPositive = change && change.startsWith('+');

  return (
    <Box
      bg="white"
      p={6}
      borderRadius="lg"
      shadow="sm"
      borderLeft="4px"
      borderLeftColor={`${colorScheme}.500`}
    >
      <Stat>
        <StatLabel color="gray.600">{title}</StatLabel>
        <StatNumber fontSize="2xl">{value}</StatNumber>
        {change && (
          <StatHelpText>
            <StatArrow type={isPositive ? 'increase' : 'decrease'} />
            {change}
          </StatHelpText>
        )}
      </Stat>
    </Box>
  );
};