# grapql-basics
An introduction to Grapql Query and Mutation using Basic data. The code queries all datatypes below using an array as data source:
- type Game {
        id: ID!
        title: String!
        platform: [String!]!
        reviews: [Review!]
    }
 -  type Review {
        id: ID!
        rating: Int!
        content: String!
        game: Game!
        author: Author!
    }

-   type Author {
        id: ID!
        name: String
        verified: Boolean!
        reviews: [Review!]
    }

Mutation is for only Game data to create, update and delete.

- [grapql-basics](#grapql-basics)
- [Getting Started](#getting-started)
  - [Requirements](#requirements)
  - [Setup](#setup)

# Getting Started

## Requirements

- [node](https://nodejs.org/en/download)
    - You'll know you've installed it right if you can run `node --version` and get a response like `v23.0.1`
- [git](https://git-scm.com/downloads)
    - You'll know you've installed it right if you can run `git --version` and get a response like `git version 2.33.0`

## Setup

```bash
git clone https://github.com/hasheddev/grapql-basics
cd grapql-basics
npm install
node index.js
```