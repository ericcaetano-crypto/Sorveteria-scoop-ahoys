# 🍦 Scoop Ahoys — Infraestrutura de Rede

Projeto final da disciplina de **Fundamentos de Sistemas Operacionais e Sistemas Operacionais de Redes** (4º ano de Informática).

A empresa fictícia atribuída ao grupo é a sorveteria **Scoop Ahoys**. Este repositório reúne os scripts de implantação, os três sites e a documentação da infraestrutura.

## Integrantes

- José Henrique da Silva
- Samuellyson Jacó Guilherme de Lima
- Eric Caetano Nunes
- Pedro Lucas Teixeira Torres

## Requisitos do projeto

| Item | Requisito |
|---|---|
| Servidor web | 3 sites |
| Servidor de arquivos | 5 pastas compartilhadas (1 por funcionário + "Planilhas de Vendas") |
| Servidor DHCP | Configuração de IP da rede |
| Controlador de domínio (AD) | Usuários administrados de forma centralizada |
| Acesso remoto | SSH em todos os servidores Linux usados |

### Funcionários no AD

| Departamento | Usuário |
|---|---|
| Vendas | Steve Harrington, Robin Buckley |
| Administrador | Jim Hopper |
| Atendimento online | Max Mayfield |

Todos também possuem usuário no domínio, e os membros do grupo fazem parte da TI.

## Servidores

| Servidor | Função |
|---|---|
| `SA-DC01` | Controlador de domínio, DNS, DHCP e compartilhamentos de arquivos |
| `SA-WEB01` | Servidor web (IIS) |

- **Domínio:** `ad.scoopahoys.test`
- **Sistema:** Windows Server 2022 (Experiência Desktop)
- **Rede:** Rede Interna nas VMs (não usar Bridge, por causa do DHCP)

## Sites

| Site | Pasta | Porta | Endereço |
|---|---|---|---|
| Institucional | `Sites/Institucional` | **80** | `http://www.ad.scoopahoys.test` |
| Delivery | `Sites/Delivery` | **80** | `http://delivery.ad.scoopahoys.test` |
| Portal interno | `Sites/Portal` | **8080** | `http://portal.ad.scoopahoys.test:8080` |

Os dois sites públicos usam a porta padrão do HTTP e são separados por nome de host. O portal interno usa uma porta diferente da padrão, como pede o enunciado.

### Funcionalidades

- **Institucional:** selo "Aberto agora / Fechado agora", filtro de sabores com detalhes, sugestão de sabores aleatória e formulário de contato de demonstração.
- **Delivery:** carrinho com tamanhos, cobertura, cupom `SCOOP10`, entrega ou retirada, e geração de número de pedido. Os pedidos são apenas de demonstração, nada é cobrado ou enviado.
- **Portal interno:** relógio com destaque do turno atual, avisos filtráveis, checklist de abertura e calculadora de troco.

### Estrutura de cada site

```
Sites/<Site>/
├── index.html   # conteúdo
├── style.css    # aparência
└── script.js    # interatividade
```

> Os três arquivos precisam ficar **na mesma pasta**. Abrir só o `index.html` isolado mostra a página sem estilo e sem funcionar.

## Estrutura do projeto

```
ScoopAhoys/
├── Configuracoes/
│   └── TI.txt
├── Documentacao/
│   └── Roteiro.txt
├── Scripts/
│   ├── 00-Preparar-Servidor.ps1
│   ├── 01-Instalar-AD.ps1
│   ├── 02-Registros-DNS.ps1
│   ├── 03-Usuarios-Grupos.ps1
│   ├── 04-Compartilhamentos.ps1
│   ├── 05-IIS-Sites.ps1
│   ├── 06-DHCP.ps1
│   └── 07-Testar-DC.ps1
└── Sites/
    ├── Institucional/
    ├── Delivery/
    └── Portal/
```

## Como implantar

Copie a pasta `ScoopAhoys` para `C:\` das duas VMs. Em cada janela nova do PowerShell, como administrador:

```powershell
cd C:\ScoopAhoys\Scripts
Set-ExecutionPolicy -Scope Process Bypass -Force
Unblock-File .\*.ps1
```

**No `SA-DC01`:**

1. `.\00-Preparar-Servidor.ps1 -Tipo DC` e depois `Restart-Computer`
2. `.\01-Instalar-AD.ps1` (reinicia sozinho)
3. `.\02-Registros-DNS.ps1`
4. `.\03-Usuarios-Grupos.ps1`
5. `.\04-Compartilhamentos.ps1`
6. `.\06-DHCP.ps1`

**No `SA-WEB01` (com o DC ligado):**

7. `.\00-Preparar-Servidor.ps1 -Tipo WEB` e depois `Restart-Computer`
8. Entrar no domínio:
   ```powershell
   Add-Computer -DomainName ad.scoopahoys.test -Credential (Get-Credential) -Restart
   ```
9. `.\05-IIS-Sites.ps1` (instala o IIS, publica os 3 sites e libera as portas 80 e 8080 no firewall)

> Se clonar uma VM, rode o sysprep com a opção **Generalizar** antes de usar.

## Testes

1. No `SA-DC01`: `.\07-Testar-DC.ps1`
2. No navegador, abrir os três endereços da tabela de sites.
3. Pastas compartilhadas, com um usuário de teste:
   ```powershell
   net use Z: "\\192.168.10.10\Steve Harrington" /user:SCOOPAHOYS\steve.harrington *
   ```
4. DHCP (com uma VM cliente na mesma Rede Interna): deixar a placa em modo automático e rodar `ipconfig /renew`.

## Observações

- O pacote usa apenas Windows Server. A exigência de SSH vale para os servidores Linux, caso o grupo utilize algum.
- Os nomes `delivery.ad.scoopahoys.test` e `www.ad.scoopahoys.test` dependem dos registros DNS criados pelo script `02-Registros-DNS.ps1`.
- Projeto escolar fictício.
