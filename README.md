# 🚗 FIPE Vehicle App

Aplicação fullstack para consulta de preços de veículos utilizando a API pública da Tabela FIPE.

O sistema permite selecionar o tipo de veículo, buscar marcas, modelos e visualizar os valores por ano de forma simples e interativa.

---

## 📸 Interface

<img src="./src/main/resources/static/index.html" alt="Interface do projeto" />

> Interface moderna com seleção de veículo (Carro, Moto, Caminhão)

---

## 🧠 Funcionalidades

* Seleção do tipo de veículo (Carro, Moto, Caminhão)
* Listagem de marcas via API FIPE
* Busca de modelos por nome
* Consulta de anos disponíveis
* Exibição de preços por ano
* Interface visual interativa (frontend)

---

## 🏗️ Estrutura do Projeto

```
src/main/java/com.projeto.demo
│
├── model
│   ├── Marca.java
│   ├── Modelo.java
│   └── Veiculo.java
│
├── service
│   ├── ConsumoApi.java
│   ├── ConverteDados.java
│   ├── DadosModelos.java
│   └── Ano.java
│
├── principal
│   ├── DemoApplication.java
│   └── Principal.java
```

---

## ⚙️ Tecnologias utilizadas

### Backend

* Java 17+
* Spring Boot
* Maven
* Jackson
* Streams API

### Frontend

* HTML
* CSS
* JavaScript

---

## 🔗 API utilizada

```
https://parallelum.com.br/fipe/api/v1/
```

---

## 🚀 Como executar

### ▶ Backend

```bash
./mvnw spring-boot:run
```

---

### 🌐 Frontend

Abra o arquivo:

```
src/main/resources/static/index.html
```

ou utilize Live Server

---

## 📊 Exemplo de saída

```
Ano: 2003 | Valor: R$ 15.872,00 | Combustível: Gasolina
Ano: 2002 | Valor: R$ 14.403,00 | Combustível: Gasolina
Ano: 2001 | Valor: R$ 13.435,00 | Combustível: Gasolina
```

---

## 🎯 Aprendizados

* Consumo de API REST
* Conversão de JSON com Jackson
* Uso de Streams no Java
* Estruturação de projeto em camadas
* Integração entre backend e frontend

---

## 🚧 Melhorias futuras

* Criar endpoints REST no backend
* Conectar frontend diretamente ao backend
* Deploy da aplicação (Render / Vercel)
* Implementar filtros e ordenação
* Melhorar UX da interface

---

## 👨‍💻 Autor

Thiago Silva

---

## ⭐ Projeto para portfólio

Este projeto foi desenvolvido com foco em aprendizado prático de backend Java e integração com APIs externas.
