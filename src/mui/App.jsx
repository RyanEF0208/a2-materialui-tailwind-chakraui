import {
  Alert, AppBar, Avatar, Box, Button, Chip, CircularProgress, Container,
  Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Paper, Stack,
  Table, TableBody, TableCell, TableContainer, TableHead, TablePagination,
  TableRow, TextField, Toolbar, Typography,
} from "@mui/material";
import { useBeneficiarios, OPCOES_STATUS } from "../shared/useBeneficiarios.js";
import { formatarData, formatarMoeda, iniciais } from "../shared/formatadores.js";

const COR_STATUS = { Ativo: "success", Pendente: "warning", Inativo: "default" };

export default function App() {
  const lista = useBeneficiarios();

  return (
    <>
      <AppBar position="static" elevation={0} sx={{ bgcolor: "#0f172a" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography component="span" fontWeight={700}>SocialConnect</Typography>
          <Chip label="Versão Material UI" size="small" sx={{ bgcolor: "#1e293b", color: "#e2e8f0" }} />
        </Toolbar>
      </AppBar>

      <Container component="main" maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h1" gutterBottom>Beneficiários</Typography>
        <Typography color="text.secondary" mb={3}>
          Consulte os cadastros, filtre pela situação e abra os detalhes de cada família.
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2, alignItems: { sm: "center" } }}>
          <TextField
            label="Buscar"
            placeholder="Nome, bairro, programa ou CPF"
            value={lista.busca}
            onChange={(e) => lista.setBusca(e.target.value)}
            size="small"
            sx={{ flex: 1, bgcolor: "background.paper" }}
          />
          <TextField
            select
            label="Situação"
            value={lista.status}
            onChange={(e) => lista.setStatus(e.target.value)}
            size="small"
            sx={{ minWidth: 180, bgcolor: "background.paper" }}
          >
            {OPCOES_STATUS.map((op) => (
              <MenuItem key={op} value={op}>{op}</MenuItem>
            ))}
          </TextField>
          <Typography role="status" color="text.secondary" sx={{ whiteSpace: "nowrap" }}>
            {lista.total} {lista.total === 1 ? "beneficiário" : "beneficiários"}
          </Typography>
        </Stack>

        {lista.erro && <Alert severity="error" sx={{ mb: 2 }}>{lista.erro}</Alert>}

        <Paper variant="outlined">
          <TableContainer>
            <Table aria-label="Lista de beneficiários">
              <TableHead>
                <TableRow>
                  <TableCell>Beneficiário</TableCell>
                  <TableCell>Programa</TableCell>
                  <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>Bairro</TableCell>
                  <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>Cadastro</TableCell>
                  <TableCell>Situação</TableCell>
                  <TableCell align="right">Ações</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {lista.carregando && (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                      <CircularProgress size={28} aria-label="Carregando beneficiários" />
                    </TableCell>
                  </TableRow>
                )}

                {!lista.carregando && lista.total === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 6, color: "text.secondary" }}>
                      Nenhum beneficiário encontrado. Ajuste a busca ou escolha outra situação.
                    </TableCell>
                  </TableRow>
                )}

                {lista.itensDaPagina.map((b) => (
                  <TableRow key={b.id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                        <Avatar sx={{ bgcolor: "primary.main", width: 36, height: 36, fontSize: 14 }}>
                          {iniciais(b.nome)}
                        </Avatar>
                        <Box>
                          <Typography fontWeight={600} fontSize={14}>{b.nome}</Typography>
                          <Typography color="text.secondary" fontSize={13}>CPF {b.cpf}</Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>{b.programa}</TableCell>
                    <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>{b.bairro}</TableCell>
                    <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>{formatarData(b.dataCadastro)}</TableCell>
                    <TableCell>
                      <Chip label={b.status} color={COR_STATUS[b.status]} size="small" variant="outlined" />
                    </TableCell>
                    <TableCell align="right">
                      <Button size="small" onClick={() => lista.abrirDetalhes(b)} aria-label={`Ver detalhes de ${b.nome}`}>
                        Ver detalhes
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            component="div"
            count={lista.total}
            page={lista.pagina}
            onPageChange={(_, nova) => lista.setPagina(nova)}
            rowsPerPage={lista.porPagina}
            rowsPerPageOptions={[]}
          />
        </Paper>
      </Container>

      <Dialog open={Boolean(lista.selecionado)} onClose={lista.fecharDetalhes} fullWidth maxWidth="sm">
        {lista.selecionado && <Detalhes b={lista.selecionado} onFechar={lista.fecharDetalhes} />}
      </Dialog>
    </>
  );
}

function Detalhes({ b, onFechar }) {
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
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        {b.nome}
        <Chip label={b.status} color={COR_STATUS[b.status]} size="small" variant="outlined" />
      </DialogTitle>
      <DialogContent dividers>
        <Box component="dl" sx={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 3, rowGap: 1.5, m: 0 }}>
          {campos.map(([rotulo, valor]) => (
            <Box key={rotulo} sx={{ display: "contents" }}>
              <Typography component="dt" color="text.secondary">{rotulo}</Typography>
              <Typography component="dd" m={0} fontWeight={500}>{valor}</Typography>
            </Box>
          ))}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onFechar}>Fechar</Button>
      </DialogActions>
    </>
  );
}
