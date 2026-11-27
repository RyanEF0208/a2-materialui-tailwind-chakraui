import {
  Alert, Avatar, Badge, Box, Button, ButtonGroup, CloseButton, Container,
  DataList, Dialog, Field, Flex, Heading, IconButton, Input, NativeSelect,
  Pagination, Portal, Spinner, Stack, Table, Text,
} from "@chakra-ui/react";
import { useBeneficiarios, OPCOES_STATUS } from "../shared/useBeneficiarios.js";
import { formatarData, formatarMoeda, iniciais } from "../shared/formatadores.js";

const PALETA_STATUS = { Ativo: "green", Pendente: "orange", Inativo: "gray" };

export default function App() {
  const lista = useBeneficiarios();

  return (
    <Box minH="100vh" bg="gray.50" color="noite">
      <Box as="header" bg="noite" color="white">
        <Flex maxW="6xl" mx="auto" px={{ base: 4, sm: 6 }} py={4} justify="space-between" align="center">
          <Text fontWeight="bold">SocialConnect</Text>
          <Badge bg="gray.800" color="gray.200" rounded="full" px={3}>Versão Chakra UI</Badge>
        </Flex>
      </Box>

      <Container as="main" maxW="6xl" py={8}>
        <Heading as="h1" fontSize="1.75rem" mb={2}>Beneficiários</Heading>
        <Text color="gray.600" mb={6}>
          Consulte os cadastros, filtre pela situação e abra os detalhes de cada família.
        </Text>

        <Stack direction={{ base: "column", sm: "row" }} gap={4} mb={4} align={{ sm: "flex-end" }}>
          <Field.Root flex="1">
            <Field.Label>Buscar</Field.Label>
            <Input
              type="search"
              bg="white"
              placeholder="Nome, bairro, programa ou CPF"
              value={lista.busca}
              onChange={(e) => lista.setBusca(e.target.value)}
            />
          </Field.Root>
          <Field.Root w={{ sm: "48" }}>
            <Field.Label>Situação</Field.Label>
            <NativeSelect.Root bg="white">
              <NativeSelect.Field value={lista.status} onChange={(e) => lista.setStatus(e.target.value)}>
                {OPCOES_STATUS.map((op) => (
                  <option key={op} value={op}>{op}</option>
                ))}
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
          <Text role="status" color="gray.600" whiteSpace="nowrap" pb={{ sm: 2 }}>
            {lista.total} {lista.total === 1 ? "beneficiário" : "beneficiários"}
          </Text>
        </Stack>

        {lista.erro && (
          <Alert.Root status="error" mb={4}>
            <Alert.Indicator />
            <Alert.Title>{lista.erro}</Alert.Title>
          </Alert.Root>
        )}

        <Box bg="white" borderWidth="1px" borderColor="gray.200" rounded="xl" overflow="hidden">
          <Table.ScrollArea>
            <Table.Root size="md" aria-label="Lista de beneficiários">
              <Table.Header>
                <Table.Row bg="gray.100">
                  <Table.ColumnHeader>Beneficiário</Table.ColumnHeader>
                  <Table.ColumnHeader>Programa</Table.ColumnHeader>
                  <Table.ColumnHeader hideBelow="md">Bairro</Table.ColumnHeader>
                  <Table.ColumnHeader hideBelow="md">Cadastro</Table.ColumnHeader>
                  <Table.ColumnHeader>Situação</Table.ColumnHeader>
                  <Table.ColumnHeader textAlign="end">Ações</Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {lista.carregando && (
                  <Table.Row>
                    <Table.Cell colSpan={6} textAlign="center" py={12}>
                      <Spinner color="marca.600" aria-label="Carregando beneficiários" />
                    </Table.Cell>
                  </Table.Row>
                )}

                {!lista.carregando && lista.total === 0 && (
                  <Table.Row>
                    <Table.Cell colSpan={6} textAlign="center" py={12} color="gray.500">
                      Nenhum beneficiário encontrado. Ajuste a busca ou escolha outra situação.
                    </Table.Cell>
                  </Table.Row>
                )}

                {lista.itensDaPagina.map((b) => (
                  <Table.Row key={b.id} _hover={{ bg: "gray.50" }}>
                    <Table.Cell>
                      <Flex align="center" gap={3}>
                        <Avatar.Root size="sm" colorPalette="marca" variant="solid">
                          <Avatar.Fallback>{iniciais(b.nome)}</Avatar.Fallback>
                        </Avatar.Root>
                        <Box>
                          <Text fontWeight="semibold">{b.nome}</Text>
                          <Text fontSize="13px" color="gray.500">CPF {b.cpf}</Text>
                        </Box>
                      </Flex>
                    </Table.Cell>
                    <Table.Cell>{b.programa}</Table.Cell>
                    <Table.Cell hideBelow="md">{b.bairro}</Table.Cell>
                    <Table.Cell hideBelow="md">{formatarData(b.dataCadastro)}</Table.Cell>
                    <Table.Cell>
                      <Badge colorPalette={PALETA_STATUS[b.status]} variant="outline" rounded="full">{b.status}</Badge>
                    </Table.Cell>
                    <Table.Cell textAlign="end">
                      <Button
                        size="sm"
                        variant="ghost"
                        colorPalette="marca"
                        onClick={() => lista.abrirDetalhes(b)}
                        aria-label={`Ver detalhes de ${b.nome}`}
                      >
                        Ver detalhes
                      </Button>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Table.ScrollArea>

          <Flex justify="flex-end" borderTopWidth="1px" borderColor="gray.200" px={4} py={3}>
            <Pagination.Root
              count={lista.total}
              pageSize={lista.porPagina}
              page={lista.pagina + 1}
              onPageChange={(e) => lista.setPagina(e.page - 1)}
            >
              <ButtonGroup variant="ghost" size="sm" colorPalette="marca">
                <Pagination.PrevTrigger asChild>
                  <IconButton aria-label="Página anterior">‹</IconButton>
                </Pagination.PrevTrigger>
                <Pagination.Items
                  render={(pagina) => (
                    <IconButton variant={{ base: "ghost", _selected: "solid" }}>{pagina.value}</IconButton>
                  )}
                />
                <Pagination.NextTrigger asChild>
                  <IconButton aria-label="Próxima página">›</IconButton>
                </Pagination.NextTrigger>
              </ButtonGroup>
            </Pagination.Root>
          </Flex>
        </Box>
      </Container>

      <Dialog.Root
        open={Boolean(lista.selecionado)}
        onOpenChange={(e) => !e.open && lista.fecharDetalhes()}
        size="md"
        placement="center"
      >
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              {lista.selecionado && <Detalhes b={lista.selecionado} />}
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </Box>
  );
}

function Detalhes({ b }) {
  const campos = [
    ["CPF", b.cpf],
    ["NIS", b.nis],
    ["Programa", b.programa],
    ["Bairro", b.bairro],
    ["Pessoas na família", b.membrosFamilia],
    ["Renda per capita", formatarMoeda(b.rendaPerCapita)],
    ["Telefone", b.telefone],
    ["Cadastrado em", formatarData(b.dataCadastro)],
  ];

  return (
    <>
      <Dialog.Header>
        <Flex align="center" gap={3}>
          <Dialog.Title>{b.nome}</Dialog.Title>
          <Badge colorPalette={PALETA_STATUS[b.status]} variant="outline" rounded="full">{b.status}</Badge>
        </Flex>
      </Dialog.Header>
      <Dialog.Body>
        <DataList.Root orientation="horizontal" gap={3}>
          {campos.map(([rotulo, valor]) => (
            <DataList.Item key={rotulo}>
              <DataList.ItemLabel minW="40">{rotulo}</DataList.ItemLabel>
              <DataList.ItemValue fontWeight="medium">{valor}</DataList.ItemValue>
            </DataList.Item>
          ))}
        </DataList.Root>
      </Dialog.Body>
      <Dialog.Footer>
        <Dialog.ActionTrigger asChild>
          <Button variant="ghost" colorPalette="marca">Fechar</Button>
        </Dialog.ActionTrigger>
      </Dialog.Footer>
      <Dialog.CloseTrigger asChild>
        <CloseButton size="sm" aria-label="Fechar detalhes" />
      </Dialog.CloseTrigger>
    </>
  );
}
