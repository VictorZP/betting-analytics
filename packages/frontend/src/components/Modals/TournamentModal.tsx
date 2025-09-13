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
  Textarea,
} from "@chakra-ui/react";
import { useState } from "react";

interface TournamentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (tournamentData: any) => void;
}

export const TournamentModal = ({
  isOpen,
  onClose,
  onSubmit,
}: TournamentModalProps) => {
  const [tournamentData, setTournamentData] = useState({
    name: "",
    sport: "",
    startDate: "",
    endDate: "",
    description: "",
    status: "upcoming",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(tournamentData);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Добавить турнир</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <form onSubmit={handleSubmit}>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Название турнира</FormLabel>
                <Input
                  value={tournamentData.name}
                  onChange={(e) =>
                    setTournamentData({ ...tournamentData, name: e.target.value })
                  }
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Вид спорта</FormLabel>
                <Select
                  placeholder="Выберите вид спорта"
                  value={tournamentData.sport}
                  onChange={(e) =>
                    setTournamentData({ ...tournamentData, sport: e.target.value })
                  }
                >
                  <option value="football">Футбол</option>
                  <option value="basketball">Баскетбол</option>
                  <option value="hockey">Хоккей</option>
                </Select>
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Дата начала</FormLabel>
                <Input
                  type="date"
                  value={tournamentData.startDate}
                  onChange={(e) =>
                    setTournamentData({
                      ...tournamentData,
                      startDate: e.target.value,
                    })
                  }
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Дата окончания</FormLabel>
                <Input
                  type="date"
                  value={tournamentData.endDate}
                  onChange={(e) =>
                    setTournamentData({
                      ...tournamentData,
                      endDate: e.target.value,
                    })
                  }
                />
              </FormControl>

              <FormControl>
                <FormLabel>Описание</FormLabel>
                <Textarea
                  value={tournamentData.description}
                  onChange={(e) =>
                    setTournamentData({
                      ...tournamentData,
                      description: e.target.value,
                    })
                  }
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Статус</FormLabel>
                <Select
                  value={tournamentData.status}
                  onChange={(e) =>
                    setTournamentData({
                      ...tournamentData,
                      status: e.target.value,
                    })
                  }
                >
                  <option value="upcoming">Предстоящий</option>
                  <option value="ongoing">Текущий</option>
                  <option value="completed">Завершенный</option>
                </Select>
              </FormControl>

              <Button type="submit" colorScheme="blue" width="full">
                Добавить турнир
              </Button>
            </VStack>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};