import { Feather } from "@expo/vector-icons";

export interface FloatingIconProps {
    name: React.ComponentProps<typeof Feather>["name"];
    size: number;
    top?: number | `${number}%`;
    left?: number | `${number}%`;
    right?: number | `${number}%`;
    bottom?: number | `${number}%`;
    delay?: number;
    duration?: number;
}

export interface InputFieldProps {
    label: string;
    icon: React.ComponentProps<typeof Feather>["name"];
    value: string;
    onChangeText: (v: string) => void;
    placeholder?: string;
    keyboardType?: "default" | "email-address" | "phone-pad" | "numeric";
    secureTextEntry?: boolean;
    rightIcon?: React.ComponentProps<typeof Feather>["name"];
    onRightIconPress?: () => void;
    autoCapitalize?: "none" | "sentences" | "words" | "characters";
}

export interface Producao {
    date: string | number | Date;
    id: number;
    tanqueId?: number | null;
    tanqueNome?: string | null;
    data: string;
    producao_diaria: number | string;
    observacoes: string | null;
    criado_em: string;
}

export interface Animal {
    id: number;
    usuario_id?: number;
    idempotency_key?: string;
    nome: string;
    identificador: string;
    status?: "ativo" | "inativo" | "vendido" | null;

    producao_media_diaria?: number | null;
    raca?: string | null;
    peso?: number | null;
    descricao?: string | null;

    data_nascimento: string;
    data_ultimo_parto?: string | null;
    dias_descarte_leite?: number | null;

    // Novos campos
    vaca_vazia?: boolean | number | null;
    status_reprodutivo?: import("../utils/statusReprodutivo").StatusReprodutivo;
    prenha: boolean;
    em_cio: boolean;
    abortou: boolean;
    nao_emprenha: boolean;
    mastite: boolean;
    tratamento_mastite?: string | null;
    doente?: boolean | number | null;
    doenca?: "mastite" | "parasitas" | "outra" | null;
    descricao_doenca?: string | null;
    parasitas?: boolean | number | null;
    tipo_parasita?: "endoparasitas" | "ectoparasitas" | "ambos" | null;
    data_identificacao?: string | null;
    observacoes_saude?: string | null;
    data_inicio_tratamento?: string | null;
    data_fim_tratamento?: string | null;

    data_reproducao?: string | null;
    data_base_gestacao?: string | null;
    data_cobertura?: string | null;
    data_inseminacao?: string | null;
    data_confirmacao_prenhez?: string | null;
    data_prevista_parto?: string | null;
    data_prevista_secagem?: string | null;

}

export type CategoriaCompra = "racao" | "medicamento" | "equipamento" | "manutencao" | "outros";
export type FinalidadeTratamento = "mastite" | "outro_tratamento" | "uso_geral";
export type StatusCompra = "pendente" | "concluido" | "cancelado";
export type TipoRacaoCompra = "milho" | "farelo_soja" | "nucleo_mineral";
export type UnidadeCompraRacao = "kg" | "saco" | "saca" | "fardo" | "unidade";

export interface Compra {
    id: number;                  // 👈 era string, agora number (vem do MySQL)
    categoria: CategoriaCompra;
    item: string;
    quantidade: number;
    precoUnitario: number;
    precoTotal: number;
    fornecedor: string;
    data: string;                // formato "YYYY-MM-DD"
    status: StatusCompra;
    tipoRacao?: TipoRacaoCompra | null;
    unidadeCompra?: UnidadeCompraRacao | null;
    pesoPorUnidadeKg?: number | null;
    quantidadeEstoqueKg?: number | null;
    finalidadeTratamento?: FinalidadeTratamento | null;
    finalidadeDescricao?: string | null;
    observacoes?: string | null;
}

export interface Receita {
    id: number;
    data: string;
    litros: number;
    precoPorLitro: number;
    valorTotal: number;
    comprador: string;
    tipoReceita?: "leite" | "animal";
    animalId?: number | null;
    animalNome?: string | null;
    animalIdentificador?: string | null;
    animalPeso?: number | null;
    valorAnimal?: number | null;
    observacoes?: string | null;
}

export type StatusFinanciamento = "ativo" | "quitado" | "cancelado";

export interface Financiamento {
    id: number;
    nome: string;
    credor?: string | null;
    valorTotal: number;
    quantidadeParcelas: number;
    parcelasPagas: number;
    dataFinanciamento?: string | null;
    dataVencimentoParcela: string;
    observacoes?: string | null;
    status: StatusFinanciamento;
    valorQuitacao?: number | null;
    descontoQuitacao?: number | null;
    dataQuitacao?: string | null;
}

export type ReceitaOfflineDados = {
    tipoReceita?: "leite" | "animal";
    data: string;
    litros?: number;
    precoPorLitro?: number;
    animalId?: number | null;
    animalNome?: string | null;
    animalIdentificador?: string | null;
    animalPeso?: number | null;
    valorAnimal?: number | null;
    comprador: string;
    observacoes?: string | null;
};