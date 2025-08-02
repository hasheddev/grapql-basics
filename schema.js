export const typeDefs = `#graphql
    type Game {
        id: ID!
        title: String!
        platform: [String!]!
        reviews: [Review!]
    }
    type Review {
        id: ID!
        rating: Int!
        content: String!
        game: Game!
        author: Author!
    }
    type Author {
        id: ID!
        name: String
        verified: Boolean!
        reviews: [Review!]
    }
    type Query {
        reviews: [Review]
        games: [Game]
        authors: [Author]
        review(id: ID!): Review
        game(id: ID!): Game
        author(id: ID!): Author
    }
    type Mutation {
        deleteGame(id: ID!): [Game]
        addGame(game: GameData): Game
        updateGame(id: ID!, edits: GameEditInput!): Game
    }

    input GameData {
        title: String!
        platform: [String]!
    }

    input GameEditInput {
        title: String
        platform: [String!]
    }
`


// int, floats, strings, boolean, ID   ID!=non-nullable
//[String]! can be an array of nullable values
//Query a must defined exposed entrypoint for a graph
//[Review!] might not have a review but if it does must be of type Revieq