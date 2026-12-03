import type { Compra, ReceitaOfflineDados } from "../../interfaces/interfaces";
import { adicionarTarefaOffline } from "./sincronizacaoOffline";

export type CompraOfflineDados = Omit<Compra, "id" | "precoTotal">;


async function salvarRegistroFinanceiroOffline(
    usuarioId: number,
    tarefaId: string,
    area: "Compras" | "Financeiro",
    dados: CompraOfflineDados | ReceitaOfflineDados
) {
    await adicionarTarefaOffline(usuarioId, {
        id: tarefaId,
        usuarioId,
        acao: "Novo Registro",
        area,
        dados: { ...dados, idempotencyKey: tarefaId },
        criadaEm: new Date().toISOString(),
    });

    return { salvo_offline: true as const, tarefaId };
}

export async function salvarCompraOffline(usuarioId: number, tarefaId: string, dados: CompraOfflineDados) {
    return salvarRegistroFinanceiroOffline(usuarioId, tarefaId, "Compras", dados);
}

export async function salvarReceitaOffline(usuarioId: number, tarefaId: string, dados: ReceitaOfflineDados) {
    return salvarRegistroFinanceiroOffline(usuarioId, tarefaId, "Financeiro", dados);
}
