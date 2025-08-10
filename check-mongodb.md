# 🔍 Verificação do MongoDB

## Problemas Identificados e Soluções

### 1. **MongoDB não está rodando**
**Sintoma**: Erro de conexão recusada
**Solução**: 
```bash
# Iniciar o MongoDB
mongod
```

### 2. **MongoDB não está instalado**
**Sintoma**: Comando 'mongod' não encontrado
**Solução**: 
- Baixe e instale o MongoDB Community Server
- https://www.mongodb.com/try/download/community

### 3. **Porta 27017 ocupada**
**Sintoma**: Erro de porta já em uso
**Solução**:
```bash
# Verificar processos na porta 27017
netstat -ano | findstr :27017

# Matar processo se necessário
taskkill /PID <PID> /F
```

### 4. **Permissões de acesso**
**Sintoma**: Erro de acesso negado
**Solução**:
- Execute o terminal como administrador
- Verifique permissões da pasta de dados do MongoDB

## Testes para Verificar

### Teste 1: Verificar se MongoDB está rodando
```bash
node test-mongodb.js
```

### Teste 2: Verificar se a API está funcionando
```bash
node test-api.js
```

### Teste 3: Verificar logs da aplicação
```bash
npm run start:dev
```

## Configuração Correta

### 1. MongoDB deve estar rodando na porta 27017
### 2. String de conexão: `mongodb://localhost:27017/nest`
### 3. Banco de dados: `nest`
### 4. Coleção: `carros`

## Logs Esperados

Quando tudo estiver funcionando, você deve ver:
```
🚗 API de Concessionária rodando na porta 3000
📊 MongoDB: mongodb://localhost:27017/nest
```

E nos logs de criação:
```
Criando carro: {"marca":"Toyota","modelo":"Corolla","ano":2023}
Carro criado no banco com ID: 507f1f77bcf86cd799439011
Carro criado com sucesso: 507f1f77bcf86cd799439011
```
