import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  Input,
  Select,
  Button,
  VStack,
  NumberInput,
  NumberInputField,
} from "@chakra-ui/react";
import { useState } from "react";

interface BetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (betData: any) => void;
}

export const BetModal = ({ isOpen, onClose, onSubmit }: BetModalProps) => {
  const [betData, setBetData] = useState({
    tournament: "",
    match: "",
    betType: "",
    odds: 0,
    stake: 0,
    bookmaker: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(betData);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Добавить ставку</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <form onSubmit={handleSubmit}>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Турнир</FormLabel>
                <Select
                  placeholder="Выберите турнир"
                  value={betData.tournament}
                  onChange={(e) =>
                    setBetData({ ...betData, tournament: e.target.value })
                  }
                >
                  <option value="tournament1">Турнир 1</option>
                  <option value="tournament2">Турнир 2</option>
                </Select>
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Матч</FormLabel>
                <Input
                  value={betData.match}
                  onChange={(e) =>
                    setBetData({ ...betData, match: e.target.value })
                  }
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Тип ставки</FormLabel>
                <Select
                  placeholder="Выберите тип ставки"
                  value={betData.betType}
                  onChange={(e) =>
                    setBetData({ ...betData, betType: e.target.value })
                  }
                >
                  <option value="win">Победа</option>
                  <option value="handicap">Фора</option>
                  <option value="totals">Тоталы</option>
                </Select>
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Коэффициент</FormLabel>
                <NumberInput
                  min={1}
                  value={betData.odds}
                  onChange={(value) =>
                    setBetData({ ...betData, odds: parseFloat(value) })
                  }
                >
                  <NumberInputField />
                </NumberInput>
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Сумма ставки</FormLabel>
                <NumberInput
                  min={0}
                  value={betData.stake}
                  onChange={(value) =>
                    setBetData({ ...betData, stake: parseFloat(value) })
                  }
                >
                  <NumberInputField />
                </NumberInput>
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Букмекер</FormLabel>
                <Select
                  placeholder="Выберите букмекера"
                  value={betData.bookmaker}
                  onChange={(e) =>
                    setBetData({ ...betData, bookmaker: e.target.value })
                  }
                >
                  <option value="1xbet">1xBet</option>
                  <option value="fonbet">Fonbet</option>
                  <option value="winline">Winline</option>
                </Select>
              </FormControl>

              <Button type="submit" colorScheme="blue" width="full">
                Добавить ставку
              </Button>
            </VStack>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};