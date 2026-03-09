# Jitterbit Orders API

Projeto desenvolvido para o teste técnico da Jitterbit.

## Tecnologias utilizadas

- Node.js
- Express
- MongoDB
- Mongoose

## Estrutura do projeto

Arquitetura baseada em camadas:

controllers → recebem requisições HTTP  
services → regras de negócio  
models → estrutura de dados  
routes → definição de endpoints  

## Endpoints

Criar pedido

POST /order

Buscar pedido

GET /order/:id

Listar pedidos

GET /order/list

Excluir pedido

DELETE /order/:id

## Exemplo de request

POST /order
